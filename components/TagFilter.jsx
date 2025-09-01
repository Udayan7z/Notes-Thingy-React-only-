import React from "react";
export default function TagFilter({tags, filterTags, setFilterTags}){
    return(
        <select
        value={filterTags}
        onChange={e=>setFilterTags(e.target.value)} >
            <option value="">All Tags</option>
            {tags.map((tag, index)=>(
                <option key={index} value={tag}>{tag}</option>
            ))}
        </select>
    )
}