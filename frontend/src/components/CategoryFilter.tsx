import { useEffect, useState } from "react";
import './CategoryFilter.css';

const API_URL = 'https://waterproject-jalen-backend-fdd5gza7fkcbc0fu.westus2-01.azurewebsites.net/api/Water';

function CategoryFilter ({selectedCategories, setSelectedCategories}: 
    {selectedCategories: string[], setSelectedCategories: (selectedCategories: string[]) => void})
    
{  
    const [categories, setCategories] = useState<string[]>([]);
    

    useEffect(() => {
        const fetchCategories = async () => {
            try
            {const response = await fetch(`${API_URL}/GetProjectTypes`);
            const data = await response.json();
            console.log('Fetched categories:', data);
            setCategories(data);}
            catch (error)            {
                console.error('Error fetching categories:', error);
            }
        };

        fetchCategories();
    }, []);

    function handleCheckBoxChange({target}: {target: HTMLInputElement}) {
        const updatedCategories = selectedCategories.includes(target.value)?
            selectedCategories.filter(c => c !== target.value) : [...selectedCategories, target.value];

        setSelectedCategories(updatedCategories);
    }

    return (
        <div className="category-filter">
            <h5>Project Types</h5>
            <div className="category-list">
                {categories.map((c) => (
                    <div key={c} className="category-item">
                        <input type="checkbox" id={c} value={c} className="category-checkbox"
                        onChange={handleCheckBoxChange}
                        />
                        <label htmlFor={c}>{c}</label>
                    </div>
                
            ))}
            </div>

        </div>
  );
}

export default CategoryFilter;