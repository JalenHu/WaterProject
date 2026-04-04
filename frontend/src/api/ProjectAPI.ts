import type { Project } from "../types/Project";

const API_URL = 'https://https://waterproject-jalen-backend-fdd5gza7fkcbc0fu.westus2-01.azurewebsites.net/api/Water/AllProjects:5000/api/Water';

interface FetchProjectsResponse {
  projects: Project[];
  totalNumProjects: number;
}


export const fetchProjects = async (
  page: number,
  pageSize: number,
  selectedCategories: string[],
): Promise<FetchProjectsResponse> => {
    try {
        const categoryParams = selectedCategories
            .map((cat) => `projectTypes=${encodeURIComponent(cat)}`)
            .join('&');

        const url = `${API_URL}/AllProjects?pageNum=${page}&pageSize=${pageSize}${categoryParams ? `&${categoryParams}` : ''}`;

        const response = await fetch(url);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || 'Failed to fetch projects');
        }
        return data;
    } catch (error) {
        console.error('Error fetching projects:', error);
        throw error;
    }
}

export const addProject = async (project: Project): Promise<Project> => {
    try {
        const response = await fetch(`${API_URL}/AddProjects`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(project),
        });

        if (!response.ok) {
            throw new Error('Failed to add project');
        }

        return await response.json();
    } catch (error) {
        console.error('Error adding project:', error);
        throw error;
    }
};

export const updateProject = async (projectId: number, updatedProject: Project): Promise<Project> => {
    try {
        const response = await fetch(`${API_URL}/UpdateProject/${projectId}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedProject),
        });

        if (!response.ok) {
            throw new Error('Failed to update project');
        }

        return await response.json();
    } catch (error) {
        console.error('Error updating project:', error);
        throw error;
    }
};

export const deleteProject = async (projectId: number): Promise<void> => { 
    try {
        const response = await fetch(`${API_URL}/DeleteProject/${projectId}`, {
            method: 'DELETE',
        });
        
        if (!response.ok) {
            throw new Error('Failed to delete project');
        }
    } catch (error) {
        console.error('Error deleting project:', error);
        throw error;
    }
};
