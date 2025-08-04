//This si the CourseDetails page. It provides a full description of the course and is accessible by clicking learn more in the CourseCard. It displays an image, title, full description, hours to complete and "Enrol" and "Back" buttons.

import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Container from '@mui/material/Container';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Box from '@mui/material/Box';

const CourseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:5005/api/courses/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Course not found');
        }
        return res.json();
      })
      .then((data) => {
        setCourse(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  const handleEnrol = () => {
    alert(`You have enrolled in ${course.title}!`);
      };

  if (loading) return <Container sx={{ py: 5 }}><Typography>Loading...</Typography></Container>;

  if (error)
    return (
      <Container sx={{ py: 5 }}>
        <Typography variant="h5" color="error">
          {error}
        </Typography>
        <Button variant="contained" onClick={() => navigate(-1)} sx={{ mt: 2 }}>
          Back
        </Button>
      </Container>
    );

  return (
    <Container sx={{ py: 5 }}>
      {/* Course image */}
      {course.imageUrl && (
        <Box sx={{ mb: 3 }}>
          <img
            src={course.imageUrl}
            alt={course.title}
            style={{ width: '100%', maxHeight: '200px', objectFit: 'cover', borderRadius: '8px' }}
          />
        </Box>
      )}

      {/* Course content */}
      <Typography variant="h4" gutterBottom>{course.title}</Typography>
      <Typography variant="body1" paragraph>{course.fullDescription}</Typography>
      <Typography variant="body1" paragraph>Hours to complete: {course.hoursToComplete} hours</Typography>

    {/* Modules List */}
    <ul style={{ paddingLeft: '20px', marginTop: 0 }}>
      {course.modules && course.modules.map((module, index) => (
        <li key={index}>
          <Typography variant="body2" color="text.secondary">
            {module}
          </Typography>
        </li>
      ))}
    </ul>
      <Button variant="contained" color="success" onClick={handleEnrol} sx={{ mr: 2 }}>
        Enrol in Course
      </Button>
      <Button variant="outlined" onClick={() => navigate(-1)}>
        Back
      </Button>
    </Container>
  );
};

export default CourseDetails;