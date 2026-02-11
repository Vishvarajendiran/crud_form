import { useEffect, useState } from "react"
import { createCandidate, deleteCandidate, getCandidate, updateCandidate } from "../api"
import type { Candidate } from "../types/types"

export const useCandidates = () => {

    const [candidates, setCandidates] = useState<Candidate[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const fetchAllCandidates = async () => {

        try {
            setLoading(true)
            const data = await getCandidate()
            setCandidates(data)
        } catch {
            setError("Failed to fetch users")
        }
        finally {
            setLoading(false)
        }
    }

    const addCandidates = async (candidate: Candidate) => {
        try {
            setLoading(true)
            const newCandidate = await createCandidate(candidate)
            setCandidates(prev => [...prev, newCandidate])
        } catch {
            setError("Failed to create user")
        } finally {
            setLoading(false)
        }
    }

    const updateCandidates = async (id: string, candidate: Candidate) => {
        try {
            setLoading(true)
            const updateExistingCandidate = await updateCandidate(id, candidate)
            setCandidates(prev => prev.map(u => u.id === id ? updateExistingCandidate : u))
        } catch {
            setError("Failed to update user")
        } finally {
            setLoading(false)
        }
    }

    const removeCandidates = async (id: string) => {
        try {
            setLoading(true)
            await deleteCandidate(id)
            setCandidates((prev) => prev.filter((u) => u.id !== id));

        } catch {
            setError("Failed to delete user")
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchAllCandidates()
    }, [])

    return {
        candidates, loading, error, addCandidates, updateCandidates, removeCandidates
    }
}