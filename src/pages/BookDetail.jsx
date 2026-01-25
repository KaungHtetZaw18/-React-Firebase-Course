import { useEffect } from "react";
import useFetch from "../hooks/useFetch";
import { useNavigate, useParams } from "react-router-dom";
import bookImg from "../assets/book-covers-big-2019101610.jpg";
import useTheme from "../hooks/useTheme";
export default function BookDetail() {
  let { id } = useParams();
  let url = `http://localhost:3000/books/${id}`;
  let { data: book, error, loading } = useFetch(url);
  let navigate = useNavigate();
  useEffect(() => {
    if (error) {
      setTimeout(() => {
        navigate("/");
      }, 2000);
    }
  }, [error, navigate]);
  let { isDark } = useTheme();
  return (
    <>
      {error && <div>{error}</div>}
      {loading && <div>Loading...</div>}
      {book && (
        <div
          className={`grid grid-cols-2 h-screen ${isDark ? "text-white" : ""}`}
        >
          <div>
            <img src={bookImg} alt="" className="w-[80%]" />
          </div>
          <div className="space-y-4">
            <h1 className="text-3xl font-bold">{book.title}</h1>
            <div className="space-x-3">
              {book.categories.map((c) => (
                <span
                  className="bg-blue-500 text-white rounded-full text-sm px-2 py-1"
                  key={c}
                >
                  {c}
                </span>
              ))}
            </div>
            <p>{book.description}</p>
          </div>
        </div>
      )}
    </>
  );
}
