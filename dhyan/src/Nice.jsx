import { useRef } from "react";

export default function Nice() {
  const firstCatRef = useRef(null);
  const secondCatRef = useRef(null);
  const thirdCatRef = useRef(null);

  function handleScrollToFirstCat() {
    firstCatRef.current.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center"
    });
  }

  function handleScrollToSecondCat() {
    secondCatRef.current.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center"
    });
  }

  function handleScrollToThirdCat() {
    thirdCatRef.current.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "center"
    });
  }

  return (
    <div>
      <style>{`
        .nice-container {
          border: none;
          border-radius: 12px;
          width: 420px;
          height: 340px;
          margin: 30px auto;
          padding: 20px;
          background-color: whitesmoke;
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          align-items: center;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
        }

        .nav-buttons {
          display: flex;
          gap: 12px;
          margin-bottom: 15px;
        }

        .nav-buttons button {
          background-color: #4caf50;
          color: white;
          border: none;
          border-radius: 6px;
          padding: 8px 14px;
          cursor: pointer;
          font-size: 14px;
          transition: background-color 0.3s, transform 0.2s;
        }

        .nav-buttons button:hover {
          background-color: #45a049;
          transform: scale(1.05);
        }

        .image-list {
          overflow-y: auto;
          scroll-behavior: smooth;
          width: 100%;
          height: 350px;
          display: flex;
          justify-content: center;
        }

        .image-list ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .image-list li {
          margin: 10px 0;
          display: flex;
          justify-content: center;
        }

        .image-list img {
          width: 300px;
          height: 200px;
          border-radius: 10px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
          transition: transform 0.3s;
        }

        .image-list img:hover {
          transform: scale(1.03);
        }
      `}</style>

      <div className="nice-container">
        <nav className="nav-buttons">
          <button onClick={handleScrollToFirstCat}>HUNTER 350</button>
          <button onClick={handleScrollToSecondCat}>MEATOR 450</button>
          <button onClick={handleScrollToThirdCat}>CLASSIC 650</button>
        </nav>

        <div className="image-list">
          <ul>
            <li>
              <img src="two.png.webp" alt="Neo" ref={firstCatRef} />
            </li>
            <li>
              <img src="three.png.webp" alt="Millie" ref={secondCatRef} />
            </li>
            <li>
              <img src="fifth.png" alt="Bella" ref={thirdCatRef} />
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
