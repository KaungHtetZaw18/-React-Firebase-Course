import { useEffect } from "react";
import useFetch from "../hooks/useFetch";
import { useNavigate, useParams } from "react-router-dom";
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
  return (
    <>
      {error && <div>{error}</div>}
      {loading && <div>Loading...</div>}
      {book && (
        <div>
          <h2>{book.title}</h2>
          <p>{book.description}</p>
          <p>{book.categories}</p>
        </div>
      )}
    </>
  );
}
