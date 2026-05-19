function CourseCard({ course, onDelete }) {
  return (
    <div className="course-card">
      <img src={course.image} alt={course.title} />

      <div className="course-content">
        <h3>{course.title}</h3>
        <p>{course.description}</p>
        <span>{course.category}</span>

        <button onClick={() => onDelete(course.id)}>
          Delete Course
        </button>
      </div>
    </div>
  );
}

export default CourseCard;