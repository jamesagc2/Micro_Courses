//This is the Courses page. It displays a list of all courses currently saved to the MongoDB. It has flexible sizing to be display on a range of devices.

import React, { useEffect, useState } from 'react'
import CourseCard from '../components/CourseCard/CourseCard'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import axios from 'axios'

const Courses = () => {
  const [courses, setCourses] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    axios.get('http://localhost:5005/api/courses') 
      .then((response) => {
        setCourses(response.data)
        setLoading(false)
      })
      .catch((err) => {
        setError('Failed to load courses')
        setLoading(false)
      })
  }, [])

  if (loading) return <Typography>Loading courses...</Typography>
  if (error) return <Typography color="error">{error}</Typography>

  return (
    <Container id="courses" sx={{ py: 2 }}>
      <Typography variant="h5" gutterBottom sx={{ ml: 6 }}>
        Course List
      </Typography>

      <Box display="flex" flexWrap="wrap" justifyContent="center">
        {courses.map((course) => (
          <CourseCard key={course._id} {...course} />
        ))}
      </Box>
    </Container>
  )
}

export default Courses





