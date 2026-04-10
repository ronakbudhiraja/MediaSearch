import { useDispatch } from 'react-redux';
import { addCollection, addedToast } from '../redux/features/collectionSlice';

const ResultCard = ({ item }) => {
  const dispatch = useDispatch();

  const addToCollection = (item) => {
    dispatch(addCollection(item));
    dispatch(addedToast());

    // const  oldData = JSON.parse(localStorage.getItem('collection')) || []
    // const newData = [...oldData , item ]
    // localStorage.setItem('collection', JSON.stringify(newData))
    // console.log(newData)
  };
  return (
    <div className="bg-white w-[17vw] relative h-65 rounded-xl overflow-hidden">
      <a target="_blank" className="h-full" href={item.url}>
        {item.type == 'photo' ? (
          <img className="h-full w-full object-cover object-center" src={item.src} alt="" />
        ) : (
          ''
        )}
        {item.type == 'video' ? (
          <video
            className="h-full w-full object-cover object-center"
            autoPlay
            loop
            muted
            src={item.src}
          ></video>
        ) : (
          ''
        )}
        {item.type == 'gif' ? (
          <img className="h-full w-full object-cover object-center" src={item.src} alt="" />
        ) : (
          ''
        )}
      </a>
      <div
        id="bottom"
        className=" w-full px-3   py-4 text-white absolute bottom-0 flex justify-between items-center cursor-pointer gap-3"
      >
        <h2 className="text-sm font-semibold capitalize h-15 overflow-hidden">{item.title}</h2>
        <button
          onClick={() => {
            addToCollection(item);
          }}
          className="bg-indigo-600 text-white rounded px-3 py-2 font-medium active:scale-95"
        >
          Save
        </button>
      </div>
    </div>
  );
};

export default ResultCard;
