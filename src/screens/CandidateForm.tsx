import { Button, TextField } from "@mui/material"
import { candidateFormConfig } from "../config/CandidateFormConfig"
import { useForm } from "react-hook-form"
import type { Candidate } from "../types/types"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useEffect } from "react"
// import { createCandidate, getCandidate } from "../api"
// import { getData,createData } from "../localStorage/localStorage"



function CandidateForm({ onSubmit, pickedCandidate }: any) {

    const defaultValues: Candidate = {
        firstName: "",
        lastName: "",
        email: "",
        phone: ""
    }

    const candidateSchema = z.object({
        firstName: z.string().min(1, "First Name is required"),
        lastName: z.string().min(1, "Last Name is required"),
        email: z.string().min(1, "Email is required").email("Invalid Email address"),
        phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid Indian phone number")
    })

    const { register, handleSubmit, reset, formState: { errors } } = useForm<Candidate>({
        resolver: zodResolver(candidateSchema),
        defaultValues
    })

    useEffect(() => {
        if (pickedCandidate) {
            reset(pickedCandidate)
        }
        else reset(defaultValues)

    }, [pickedCandidate, reset])

    const submitHandler = (data: Candidate) => {
        onSubmit(data)
        reset()
    }

    return (
        <form onSubmit={handleSubmit(submitHandler)} className=" col-12 border p-4 rounded">
            <h4 >Candidate Management</h4 >
            {candidateFormConfig.map(field => (
                <div className="py-2">
                    <TextField
                        fullWidth
                        id="outlined-basic"
                        variant="outlined"
                        label={field.label}
                        {...register(field.name as keyof Candidate)}
                        error={!!errors[field.name as keyof Candidate]}
                        helperText={errors[field.name as keyof Candidate]?.message}
                        InputLabelProps={{ shrink: true }}
                    />
                </div>
            ))}
            <div className="mt-4">

                <Button type="submit" variant="contained" fullWidth>
                    {pickedCandidate ? "Update Candidate" : "Add Candidate"}
                </Button>
            </div>

        </form>
    )
}

export { CandidateForm }