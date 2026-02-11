import type { Candidate } from "../types/types"

const getData = () => {
    const existing = localStorage.getItem("candidates")||[];
    return existing.length?true:false

}
const createData = (data: Candidate) => {
    const existing = localStorage.getItem("candidates");

    const candidates: Candidate[] = existing
        ? JSON.parse(existing)
        : [];

    candidates.push(data);

    localStorage.setItem("candidates", JSON.stringify(candidates));
};

export { getData,createData }