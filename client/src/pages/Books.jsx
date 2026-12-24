
import {
  useCallback,
  useEffect,
  useMemo,
  useState
} from "react";

import BookCard from "../components/BookCard";
import { apiRequest } from "../api";
import { useAuth } from "../context/AuthContext";

const emptyForm = {
  title: "",
  author: "",
  category: "",
  rating: "0"
};

function Books() {
  const { user, loading: authLoading } = useAuth();

  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("title");

  const [form, setForm] = useState(emptyForm);
  const [editingBook, setEditingBook] = useState(null);

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // GET all books from the backend
  const loadBooks = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await apiRequest("/api/books");

      setBooks(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Failed to load books");
    } finally {
      setLoading(false);
    }
  }, []);

  // Load books when the page opens
  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  // Check whether the logged-in user owns the book
  const isOwner = (book) => {
    const ownerId =
      typeof book.owner === "object"
        ? book.owner?._id || book.owner?.id
        : book.owner;

    const currentUserId = user?.id || user?._id;

    return (
      Boolean(currentUserId) &&
      String(ownerId) === String(currentUserId)
    );
  };

  // Search and sort books
  const filteredBooks = useMemo(() => {
    return books
      .filter((book) => {
        const searchText = search.toLowerCase();

        return (
          String(book.title || "")
            .toLowerCase()
            .includes(searchText) ||
          String(book.author || "")
            .toLowerCase()
            .includes(searchText) ||
          String(book.category || "")
            .toLowerCase()
            .includes(searchText)
        );
      })
      .sort((a, b) => {
        if (sortBy === "rating") {
          return Number(b.rating) - Number(a.rating);
        }

        return a.title.localeCompare(b.title);
      });
  }, [books, search, sortBy]);

  // Update form fields
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  // CREATE or UPDATE a book
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setSubmitting(true);

    const payload = {
      title: form.title.trim(),
      author: form.author.trim(),
      category: form.category.trim(),
      rating: Number(form.rating)
    };

    try {
      if (editingBook) {
        // UPDATE existing book
        const data = await apiRequest(
          `/api/books/${editingBook._id}`,
          {
            method: "PUT",
            body: JSON.stringify(payload)
          }
        );

        setBooks((previous) =>
          previous.map((book) =>
            book._id === editingBook._id
              ? data.book
              : book
          )
        );

        setMessage("تم تعديل الكتاب بنجاح");
      } else {
        // CREATE new book
        const data = await apiRequest("/api/books", {
          method: "POST",
          body: JSON.stringify(payload)
        });

        setBooks((previous) => [
          data.book,
          ...previous
        ]);

        setMessage("تمت إضافة الكتاب بنجاح");
      }

      setForm(emptyForm);
      setEditingBook(null);

    } catch (err) {
      setError(err.message || "حدث خطأ أثناء حفظ الكتاب");
    } finally {
      setSubmitting(false);
    }
  };

  // Start editing a book
  const startEditing = (book) => {
    setEditingBook(book);

    setForm({
      title: book.title,
      author: book.author,
      category: book.category,
      rating: String(book.rating)
    });

    setError("");
    setMessage("");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  // Cancel editing
  const cancelEditing = () => {
    setEditingBook(null);
    setForm(emptyForm);
    setError("");
  };

  // DELETE a book
  const deleteBook = async (bookId) => {
    const confirmed = window.confirm(
      "هل أنتِ متأكدة من حذف هذا الكتاب؟"
    );

    if (!confirmed) {
      return;
    }

    setError("");
    setMessage("");

    try {
      await apiRequest(`/api/books/${bookId}`, {
        method: "DELETE"
      });

      setBooks((previous) =>
        previous.filter((book) => book._id !== bookId)
      );

      setMessage("تم حذف الكتاب بنجاح");

    } catch (err) {
      setError(err.message || "حدث خطأ أثناء حذف الكتاب");
    }
  };

  return (
    <main className="books-page" dir="rtl">

      {/* Books Introduction */}
      <section className="books-intro">
        <span className="books-label">
          عالم من الحكايات والمعرفة
        </span>

        <h1>مكتبة مِداد</h1>

        <p>
          اكتشفي الكتب التي تناسب ذوقك وتفتح لك آفاقًا جديدة.
        </p>
      </section>

      {/* Create and Update Book Form */}
      {user && (
        <section className="book-form">
          <h2>
            {editingBook ? "تعديل الكتاب" : "إضافة كتاب جديد"}
          </h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="title"
              placeholder="عنوان الكتاب"
              value={form.title}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="author"
              placeholder="اسم المؤلف"
              value={form.author}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="category"
              placeholder="تصنيف الكتاب"
              value={form.category}
              onChange={handleChange}
              required
            />

            <input
              type="number"
              name="rating"
              placeholder="التقييم"
              min="0"
              max="5"
              step="0.1"
              value={form.rating}
              onChange={handleChange}
              required
            />

            <button
              type="submit"
              disabled={submitting}
            >
              {submitting
                ? "جارٍ الحفظ..."
                : editingBook
                  ? "حفظ التعديلات"
                  : "إضافة الكتاب"}
            </button>

            {editingBook && (
              <button
                type="button"
                onClick={cancelEditing}
              >
                إلغاء التعديل
              </button>
            )}

          </form>
        </section>
      )}

      {!authLoading && !user && (
        <p>سجّلي الدخول لإضافة كتبك وإدارتها.</p>
      )}

      {/* Success and Error Messages */}
      {error && (
        <p role="alert" className="books-error">
          {error}
        </p>
      )}

      {message && (
        <p role="status" className="books-message">
          {message}
        </p>
      )}

      {/* Search and Sorting */}
      <section className="books-toolbar">

        <input
          type="text"
          placeholder="ابحثي عن كتاب أو مؤلف أو تصنيف..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="البحث عن كتاب"
        />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          aria-label="ترتيب الكتب"
        >
          <option value="title">
            ترتيب حسب الاسم
          </option>

          <option value="rating">
            الأعلى تقييمًا
          </option>
        </select>

      </section>

      {/* Books Count */}
      <div className="books-results">
        <p>اكتشفي مجموعتنا من الكتب</p>
        <span>{filteredBooks.length} كتب</span>
      </div>

      {/* Books List */}
      {loading ? (
        <p>جارٍ تحميل الكتب...</p>
      ) : (
        <section className="books-grid">

          {filteredBooks.length > 0 ? (

            filteredBooks.map((book) => (
              <div className="book-item" key={book._id}>

                <BookCard book={book} />

                {/* Only the owner can see these buttons */}
                {isOwner(book) && (
                  <div className="book-actions">

                    <button
                      type="button"
                      onClick={() => startEditing(book)}
                    >
                      تعديل
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteBook(book._id)}
                    >
                      حذف
                    </button>

                  </div>
                )}

              </div>
            ))

          ) : (

            <div className="books-empty">
              <span>📚</span>

              <h3>لم نعثر على كتب</h3>

              <p>
                جربي البحث باستخدام اسم كتاب أو مؤلف آخر.
              </p>
            </div>

          )}

        </section>
      )}

    </main>
  );
}

export default Books;
