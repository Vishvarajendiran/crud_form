import { CandidateForm } from "../screens/CandidateForm"
import CandidateList from "../screens/CandidateList"
import { useCandidates } from "../customHooks"
import { useState } from "react"
import type { Candidate } from "../types/types"
import { DeleteModal } from "../Modules/DeleteModal"

export default function CandidatePage() {

    const { candidates, loading, removeCandidates, addCandidates, updateCandidates } = useCandidates()
    const [pickedCandidate, setPickedCandidate] = useState<any>(null)
    const [open, setOpen] = useState<boolean>(false)
    const [candidateId, setCandidateId] = useState<string>("")

    const handleSubmit = (data: Candidate) => {

        if (pickedCandidate && pickedCandidate?.id) {
            updateCandidates(pickedCandidate.id, data)
            setPickedCandidate(null)
        } else addCandidates(data)
    }

    const handleUpdateCandidate = (data: Candidate) => {
        setPickedCandidate(data)
    }

    const handleDeleteCandidate = (id: string) => {
        setOpen(true)
        setCandidateId(id)
    }
    const handleConfirmDeleteCandidate = async (id: string) => {
        await removeCandidates(id)
        setOpen(false)
    }

    return (
        <div className="d-md-flex justify-content-md-between mt-4">

            <div className="col-12 col-md-4 p-4">
                <CandidateForm
                    onSubmit={handleSubmit}
                    pickedCandidate={pickedCandidate}
                />
            </div>
            <div className="col-12 col-md-8 p-4 border-left">
                <CandidateList
                    candidates={candidates}
                    loading={loading}
                    onEdit={handleUpdateCandidate}
                    onDelete={handleDeleteCandidate}
                />
            </div>

            <DeleteModal
                open={open}
                onClose={() => setOpen(false)}
                onConfirm={() => handleConfirmDeleteCandidate(candidateId)}
            />

        </div>
    )

}

