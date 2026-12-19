import { useState } from 'react';
/*
    Sir Geremy, you are right. This is a boss fight. I almost died.
*/
export default function InputField(prop)
{

    const [query, setQuery] = useState('');
    const handleSubmit = (e) => 
    {
        e.preventDefault();
        prop.onSearch(query);
    };

    return(
         <form
            className="search-field"
            onSubmit={handleSubmit}>
                <div className="inner-form">
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search recipes..." />

                    <button>
                        Search
                    </button>
                </div>
        </form>
    )
}