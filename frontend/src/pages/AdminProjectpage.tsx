import { useEffect, useState } from "react";
import type { Project } from "../types/Project";
import { deleteProject, fetchProjects } from "../api/ProjectAPI";
import Pagination from "../components/Pagination";
import NewProjectForm from "../components/NewProjectForm";
import EditProjectForm from "../components/EditProjectForm";

const AdminProjectPage = () => {
    const [projects, setProjects] = useState<Project[]>([])
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(true);
    const [pageSize, setPageSize] = useState(10);
    const [pageNum, setPageNum] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [showForm, setShowForm] = useState(false);
    const [editingProject, setEditingProject] = useState<Project | null>(null);


useEffect(() => {
    const loadProjects = async () => {
        try {
            const data = await fetchProjects(pageNum, pageSize, []); 
            setProjects(data.projects);
            setTotalPages(Math.ceil((data.totalNumProjects || 0) / pageSize));
        } catch (err) {
            setError((err as Error).message);
        } finally {
            setLoading(false);
        }
    }

        loadProjects();
}, [pageSize, pageNum]);


const handleDelete = async (projectId: number) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this project?');
    if (!confirmDelete) return;

    try { 
        await deleteProject(projectId);
        setProjects(projects.filter((p) => projectId !== p.projectId));
    } catch (error) {
        setError((error as Error).message);
    }
};

    if (loading) return <p>Loading projects...</p>;
    if (error) return <p className="text-red-500">Error: {error}</p>;
    
    return (
        <div>
        <h1>Admin - Projects</h1>

{!showForm && (
    <button className="btn btn-success mb-3" onClick={() => setShowForm(true)}
    >
        Add New Project
    </button>
)}

{showForm && (
            <NewProjectForm
                onSuccess={() => {
                    setShowForm(false);
                    fetchProjects(pageNum, pageSize, []).then ((data) => {
                        setProjects(data.projects); // Refresh the project list after adding a new project
                    });
                }}
                onCancel={() => setShowForm(false)}
            />
    )}

{editingProject && (
    <EditProjectForm
        project={editingProject as Project}
        onSuccess={() => {
            setEditingProject(null);
            fetchProjects(pageNum, pageSize, []).then((data) => {
                setProjects(data.projects); // Refresh the project list after updating a project
            });
        }}
        onCancel={() => setEditingProject(null)}
    />
)}

        <table className="table table-bordered table-striped">
            <thead className="table-dark">
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Type</th>
                    <th>Regional Program</th>
                    <th>Impact</th>
                    <th>Phase</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {projects.map((p) => (
                    <tr key={p.projectId}>
                        <td>{p.projectId}</td>
                        <td>{p.projectName}</td>
                        <td>{p.projectType}</td>
                        <td>{p.projectRegionalProgram}</td>
                        <td>{p.projectImpact}</td>
                        <td>{p.projectPhase}</td>
                        <td>{p.projectFunctionalityStatus}</td>
                        <td>
                            <button className="btn btn-primary btn-sm w-100 mb-1" 
                            onClick={() => setEditingProject(p)}>Edit</button>
                            
                            <button className="btn btn-danger btn-sm w-100 " 
                            onClick={() => handleDelete(p.projectId)}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        <Pagination currentPage={pageNum}
                    totalPages={totalPages}
                    pageSize={pageSize}
                    onPageChange={setPageNum}
                    onPageSizeChange={(newSize) => {
                        setPageSize(newSize);
                        setPageNum(1);
                    }}
                        />
        </div>
    )
}
export default AdminProjectPage;