import React from 'react';
import './App.css';
import List from './Learn_Component/List';
import InputWithLabel from './Learn_Component/InputWithLabel';
import useSemiPersistentState from './Learn_Component/Hooks/UsePersistentHook';

const storiesReducer = (state, action) => {
    switch (action.type) {
        case 'STORIES_FETCH_INIT':
            return {
                ...state,
                isLoading: true,
                isError: false,
            };
        case 'STORIES_FETCH_SUCCESS':
            return {
                ...state,
                isLoading: false,
                isError: false,
                data: action.payload,
            };
        case 'STORIES_FETCH_FAILURE':
            return {
                ...state,
                isLoading: false,
                isError: true,
            };
        default:
            throw new Error();
    }
};

const App = () => {
    const name = "Road React";

    const [searchTerm, setSearchTerm] = useSemiPersistentState('search', 'React');

    const [stories, dispatchStories] = React.useReducer(
        storiesReducer,
        { data: [], isLoading: false, isError: false }
    );

    const handleFetchStories = React.useCallback(async () => {
        if (!searchTerm) return;

        dispatchStories({ type: 'STORIES_FETCH_INIT' });

        try {
            const response = await fetch(`https://hn.algolia.com/api/v1/search?query=${searchTerm}`);
            const result = await response.json();

            dispatchStories({
                type: 'STORIES_FETCH_SUCCESS',
                payload: result.hits,
            });
        } catch {
            dispatchStories({ type: 'STORIES_FETCH_FAILURE' });
        }
    }, [searchTerm]);

    React.useEffect(() => {
        handleFetchStories();
    }, [handleFetchStories]);

    const handleSearch = (event) => {
        setSearchTerm(event.target.value);
    };

    return (
        <div>
            <h1 className='text-3xl font-bold uppercase center'>This folder is for my {name}</h1>

            <InputWithLabel
                id="search"
                label="Search"
                type="text"
                value={searchTerm}
                onInputChange={handleSearch}
            />

            <hr />

            {stories.isError && <p>Something went wrong ...</p>}

            {stories.isLoading ? (
                <p>Loading ...</p>
            ) : (
                <List list={stories.data} />
            )}
        </div>
    )
}

export default App;
