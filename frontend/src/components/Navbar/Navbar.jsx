//This is the Navbar component. It is used as a header for teh application, dispalying the MicroCourses banner and providing navigation between the Course List and adding a new course. It will dynamically size absed on screen size and change the menu to a drawer when viewed on a mobile sized device.

import React, { useState } from 'react'
import {
  AppBar,
  Toolbar,
  Typography,
  Container,
  Button,
  Box,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Drawer,
  IconButton,
  useTheme,
  useMediaQuery,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import LocalLibraryIcon from '@mui/icons-material/LocalLibrary'
import { Link } from 'react-router-dom'

const Navbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const toggleDrawer = (open) => () => {
    setDrawerOpen(open)
  }

  const drawerLinks = [
    { text: 'Add Course', link: '/AddCourse' },
    { text: 'Course List', link: '/' }
  ]

  return (
    <>
      <AppBar position="sticky" sx={{ backgroundColor: '#042f5b' }}>
        <Container>
          <Toolbar>
            <LocalLibraryIcon sx={{ mr: 1 }} />
            <Typography variant="h5" sx={{ flexGrow: 1 }}>
              MicroCourses
            </Typography>

            {isMobile ? (
              <IconButton color="inherit" edge="end" onClick={toggleDrawer(true)}>
                <MenuIcon />
              </IconButton>
            ) : (
              <>
                <Button component={Link} to="/AddCourse" color="inherit">
                  Add Course
                </Button>
                <Button component={Link} to="/" color="inherit">
                  Course List
                </Button>
              </>
            )}
          </Toolbar>
        </Container>
      </AppBar>

      <Drawer anchor="right" open={drawerOpen} onClose={toggleDrawer(false)}>
        <Box
          sx={{ width: 200 }}
          role="presentation"
          onClick={toggleDrawer(false)}
        >
          <List>
            {drawerLinks.map((item, index) => (
              <ListItem key={index} disablePadding>
                <ListItemButton
                  component={Link}
                  to={item.link}
                  aria-label={`Navigate to ${item.text}`}
                >
                  <ListItemText primary={item.text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  )
}

export default Navbar

