import React from 'react'
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import Layout from './Layout'
import { useAuth } from '../context/AuthContext'

const BASE_URL = (import.meta.env.VITE_BACKEND_URI || "http://localhost:3002").replace(/\/+$/, "")

const SCHEME_CATEGORIES = ["All", "Income Support", "Crop Insurance", "Disaster Relief", "Subsidy & Loan", "Irrigation & Soil"]



const FarmerAssistanceDashboard = () => {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("schemes");

  // defining states of this jsx file
  const [schemes, setSchemes] = useState([])
  const [schemeLoading, setSchemeLoading] = useState(false)
  const [schemesError, setSchemesError] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const [request, setRequest] = useState([]);
  const [requestLoading, setRequestLoading] = useState(false)
  const [requestError, setRequestError] = useState("")

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        setSchemeLoading(true)
        const res = await axios.get(`${BASE_URL}/api/services/gov-schemes`, {
          params: { category: selectedCategory, search: searchQuery }
        })

      setSchemes(res.data?.schemes || []);
      } catch (err) {
        setSchemesError(
          err.response?.data?.message ||
          err.message ||
          "Unbale to fetch schemes"
        )
      }
      finally {
        setSchemeLoading(false)
      }
    }
    setSchemesError("")
    fetchSchemes()
  }, [selectedCategory, searchQuery])


  useEffect(() => {
    const fetchRequest = async () => {
      try {
        if (!token) {
          throw new Error("Non authorized user , authorization failed")
        }

        setRequestLoading(true)

        const result = await axios.get(`${BASE_URL}/api/services/my-emergency-requests`, { headers: { Authorization: `Bearer ${token}` } }
        )
        setRequest(result.data?.requests || [])
      } catch (err) {
        setRequestError(
          err.response?.data?.message ||
          err.message ||
          "Unable to fetch emergency requests"
        )
      }
      finally {
        setRequestLoading(false)
      }
    }
    setRequestError("")
    fetchRequest();
  }, [token])

  return (
    <div>

    </div>
  )
}

export default FarmerAssistanceDashboard
