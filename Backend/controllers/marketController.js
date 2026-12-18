import { MarketListing } from "../models/MarketListing.js";

const getCrops = async (req, res) => {
    try {
        const { sortBy = "name", search = "" } = req.query;
        const pipeline = [];

        if (search && search.trim()) {
            const regex = { $regex: search.trim(), $options: "i" };
            pipeline.push({
                $match: {
                    $or: [{ cropName: regex }, { category: regex }],
                },
            });
        }

        pipeline.push({
            $group: {
                _id: "$cropSlug",
                cropName: { $first: "$cropName" },
                category: { $first: "$category" },
                variety: { $first: "$variety" },
                minPrice: { $min: "$pricePerQuintal" },
                maxPrice: { $max: "$pricePerQuintal" },
                avgPrice: { $avg: "$pricePerQuintal" },
                states: { $addToSet: "$state" },
                districtsCount: { $sum: 1 },
            },
        });

        pipeline.push({
            $project: {
                _id: 0,
                cropSlug: "$_id",
                cropName: 1,
                category: 1,
                variety: 1,
                minPrice: 1,
                maxPrice: 1,
                avgPrice: { $round: ["$avgPrice", 0] },
                statesCount: { $size: "$states" },
                districtsCount: 1,
            },
        });

        let sortStage = { cropName: 1 };
        if (sortBy === "price_desc") {
            sortStage = { avgPrice: -1 };
        } else if (sortBy === "price_asc") {
            sortStage = { avgPrice: 1 };
        }
        pipeline.push({ $sort: sortStage });

        const crops = await MarketListing.aggregate(pipeline);
        return res.status(200).json({ success: true, crops });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error?.message || "Failed to fetch crops",
        });
    }
}


const getStatesByCrop = async (req, res) => {
    try {
        const cropSlug = String(req.params.cropSlug || "").trim().toLowerCase();
        if (!cropSlug) {
            return res.status(400).json({
                success: false,
                message: "Crop slug is required",
            });
        }

        const states = await MarketListing.aggregate([
            { $match: { cropSlug } },
            {
                $group: {
                    _id: "$stateSlug",
                    state: { $first: "$state" },
                    cropName: { $first: "$cropName" },
                    districtCount: { $sum: 1 },
                    minPrice: { $min: "$pricePerQuintal" },
                    maxPrice: { $max: "$pricePerQuintal" },
                    avgPrice: { $avg: "$pricePerQuintal" },
                },
            },
            {
                $project: {
                    _id: 0,
                    stateSlug: "$_id",
                    state: 1,
                    cropName: 1,
                    districtCount: 1,
                    minPrice: 1,
                    maxPrice: 1,
                    avgPrice: { $round: ["$avgPrice", 0] },
                },
            },
            { $sort: { state: 1 } },
        ]);

        if (states.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No states found for this crop",
            });
        }

        return res.status(200).json({ success: true, cropSlug, states });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error?.message || "Failed to fetch states",
        });
    }
};

const getDistrictsByState = async (req, res) => {
    try {
        const cropSlug = String(req.params.cropSlug || "").trim().toLowerCase();
        const stateSlug = String(req.params.stateSlug || "").trim().toLowerCase();

        if (!cropSlug || !stateSlug) {
            return res.status(400).json({
                success: false,
                message: "Crop and state are required",
            });
        }

        const { sortBy = "price_desc" } = req.query;
        let sortOption = { pricePerQuintal: -1 };
        if (sortBy === "price_asc") {
            sortOption = { pricePerQuintal: 1 };
        } else if (sortBy === "name") {
            sortOption = { district: 1 };
        }

        const districts = await MarketListing.find({ cropSlug, stateSlug }).sort(
            sortOption
        );

        if (districts.length === 0) {
            return res.status(404).json({
                success: false,
                message: "No districts found for this crop and state",
            });
        }

        return res.status(200).json({
            success: true,
            cropSlug,
            stateSlug,
            districts,
        });
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error?.message || "Failed to fetch districts",
        });
    }
};

export default { getCrops, getStatesByCrop, getDistrictsByState };