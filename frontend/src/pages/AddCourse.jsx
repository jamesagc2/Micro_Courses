//This is the AddCourse page. It is used to capture details for new courses. I has validation to ensure fields are completed and allows for multiple modules to be added in an array.

import React, { useState } from 'react';
import { Container, TextField, Button, Typography, Box, Stack, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import axios from 'axios';

export default function AddCoursePage() {
  const [form, setForm] = useState({
    title: '',
    imageUrl: '',
    shortDescription: '',
    fullDescription: '',
    hoursToComplete: '',
    modules: [],
  });
  const [moduleInput, setModuleInput] = useState('');
  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Add module from input
  const handleAddModule = () => {
    if (moduleInput.trim()) {
      setForm({ ...form, modules: [...form.modules, moduleInput.trim()] });
      setModuleInput('');
    }
  };

  // Remove a module by index
  const handleDeleteModule = (index) => {
    setForm({ ...form, modules: form.modules.filter((_, i) => i !== index) });
  };

  // Change a module’s value inline
  const handleModuleChange = (index, value) => {
    const newModules = [...form.modules];
    newModules[index] = value;
    setForm({ ...form, modules: newModules });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = { ...form, hoursToComplete: Number(form.hoursToComplete) };

    try {
      const res = await axios.post('http://localhost:5005/api/courses', payload);
      if (res.status === 201) {
        setSuccess(true);
        setForm({ title: '', imageUrl: '', shortDescription: '', fullDescription: '', hoursToComplete: '', modules: [] });
      }
    } catch (err) {
      console.error('Submit failed:', err);
    }
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h5" gutterBottom>Add New Course</Typography>

      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={3}>
          {['Title', 'ImageUrl', 'ShortDescription', 'FullDescription', 'HoursToComplete'].map((field, idx) => (
            <TextField
              key={idx}
              name={field}
              label={field.replace(/([A-Z])/g, ' $1')}
              value={form[field]}
              onChange={handleChange}
              fullWidth
              required
              multiline={field === 'fullDescription'}
              rows={field === 'fullDescription' ? 4 : 1}
              type={field === 'hoursToComplete' ? 'number' : 'text'}
            />
          ))}

          {/* Module input */}
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
            <TextField
              label="Add Module"
              value={moduleInput}
              onChange={(e) => setModuleInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddModule())}
              fullWidth
            />
            <Button variant="outlined" onClick={handleAddModule} sx={{ whiteSpace: 'nowrap' }}>
              Add
            </Button>
          </Box>

          {/* Module inputs with delete button */}
          <Stack spacing={1}>
            {form.modules.map((mod, i) => (
              <Box key={i} sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
                <TextField
                  value={mod}
                  onChange={(e) => handleModuleChange(i, e.target.value)}
                  fullWidth
                  size="small"
                  label={`Module ${i + 1}`}
                />
                <IconButton color="error" onClick={() => handleDeleteModule(i)} aria-label="Delete module">
                  <DeleteIcon />
                </IconButton>
              </Box>
            ))}
          </Stack>

          <Button variant="contained" color="primary" type="submit">Save Course</Button>
          {success && <Typography color="success.main">Course added successfully!</Typography>}
        </Stack>
      </Box>
    </Container>
  );
}
