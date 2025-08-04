//This is the CourseCard component. It displays basic information for each course and is displayed on the main courses screen.

import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import CardMedia from '@mui/material/CardMedia';
import { useNavigate } from 'react-router-dom';

const CourseCard = ({ _id, title, description, shortDescription, fullDescription, hoursToComplete, imageUrl, modules }) => {
  const navigate = useNavigate();

  const handleLearnMore = () => {
    navigate(`/courses/${_id}`);
  };

  return (
    <Card sx={{ 
      width: 300, 
      m: 2, 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'space-between',
      height: 450
    }}>
      <CardMedia
        sx={{ height: 180 }}
        image={imageUrl}
        title={title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography variant="h6" gutterBottom>{title}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          {description}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          {shortDescription}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          Hours to complete: {hoursToComplete}
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small" onClick={handleLearnMore}>Learn More</Button>
      </CardActions>
    </Card>
  );
};

export default CourseCard;



