import { Button, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, } from "@mui/material";
import type { Candidate } from "../types/types";
import { icons } from "../icons";

type Props = {
    candidates: Candidate[]
    loading: boolean
    onEdit: (candidate: Candidate) => void
    onDelete: (id: string) => void
}
export default function CandidateList({ candidates, loading, onEdit, onDelete }: Props) {

    if (loading) {
        // return <CircularProgress />;
    }

    return (

        <div className="">
            {candidates?.length ? (
                <TableContainer component={Paper}  sx={{ overflowX: "auto" }}>
                    <Table sx={{ minWidth: 600 }}>
                        <TableHead >
                            <TableRow>
                                <TableCell>First Name</TableCell>
                                <TableCell>Last Name</TableCell>
                                <TableCell>Email</TableCell>
                                <TableCell>Phone</TableCell>
                                <TableCell></TableCell>
                                <TableCell></TableCell>
                            </TableRow>
                        </TableHead>

                        <TableBody>
                            {candidates.map((candidate) => (
                                <TableRow key={candidate.id}>
                                    <TableCell>{candidate.firstName}</TableCell>
                                    <TableCell>{candidate.lastName}</TableCell>
                                    <TableCell>{candidate.email}</TableCell>
                                    <TableCell>{candidate.phone}</TableCell>
                                    <TableCell>
                                        <Button onClick={() => onEdit(candidate)}>
                                            <img src={icons.editCandidate} alt="Edit"/>
                                        </Button>
                                    </TableCell>
                                    <TableCell>
                                        <Button onClick={() => candidate.id && onDelete(candidate.id)}>
                                           <img src={icons.deleteCandidate} alt="Delete"width={20} />
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            ) : (<div className="h5 d-flex align-items-center" > No Candidates Found..!</div>)}

        </div>


    );
}
