import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { setQuery } from '../redux/features/searchSlice';

const SearchBar = () => {
  const [text, setText] = useState('');

  const dispatch = useDispatch();
  const submitHandler = (e) => {
    e.preventDefault();
    // console.log(text);
    dispatch(setQuery(text));
    setText('');
  };
  return (
    <div>
      <form
        onSubmit={(e) => {
          submitHandler(e);
        }}
        className="flex py-10 px-10 gap-5 bg-(--c1) "
      >
        <input
          required
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
          className="border-2   w-full px-4 py-2 text-xl outline-none rounded"
          type="text"
          placeholder="Search Anything ..."
        />
        <button className="cursor-pointer active:scale-95 border-2 px-4 py-2 text-xl outline-none rounded ">
          Search
        </button>
      </form>
    </div>
  );
};

export default SearchBar;
