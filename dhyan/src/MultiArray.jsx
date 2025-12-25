import { useState } from 'react';

let nextId = 3;
const initialList = [
  { id: 0, title: 'Patel Dhyan', seen: false },
  { id: 1, title: 'Ghandhi Pranshu', seen: false },
  { id: 2, title: 'Jain Prashuk', seen: true },
];

export default function MultiArray() {
  const [myList, setMyList] = useState(initialList);
  const [yourList, setYourList] = useState(
    initialList
  );

  function handleToggleMyList(artworkId, nextSeen) {
    const myNextList = [...myList];
    const artwork = myNextList.find(
      a => a.id === artworkId
    );
    artwork.seen = nextSeen;
    setMyList(myNextList);
  }

  function handleToggleYourList(artworkId, nextSeen) {
    const yourNextList = [...yourList];
    const artwork = yourNextList.find(
      a => a.id === artworkId
    );
    artwork.seen = nextSeen;
    setYourList(yourNextList);
  }

  return (
    
    <div 
      style={{border:"none",
            borderRadius:"10px",
            width:"500px",
            height:"auto",
            padding:"10px"
            ,textAlign:"center",
            backgroundColor:"whitesmoke",
            margin:"20px"    
            
        }}>
      <h1>Art Name List</h1>
      <h2>My list of art to see:</h2>
      <ItemList
        artworks={myList}
        onToggle={handleToggleMyList} />
      <h2>Your list of art to see:</h2>
      <ItemList
        artworks={yourList}
        onToggle={handleToggleYourList} />
    </div>
  );
}

function ItemList({ artworks, onToggle }) {
  return (
    <ul style={{border:"none",
               borderRadius:"7px",
                 backgroundColor:"lightblue"}}>
      {artworks.map(artwork => (
        <li key={artwork.id}>
          <label>
            <input
              type="checkbox"
              checked={artwork.seen}
              onChange={e => {
                onToggle(
                  artwork.id,
                  e.target.checked
                );
              }}
            />
            {artwork.title}
          </label>
        </li>
      ))}
    </ul>
  );
}
