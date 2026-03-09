import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Tabs,
  Tab,
  TextField,
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Container,
  Paper,
  IconButton,
  InputAdornment,
  Button,
  Menu,
  MenuItem,
  Chip,
  FormControl,
  Select
} from '@mui/material';
import { Search as SearchIcon, Diamond, FilterList as FilterIcon } from '@mui/icons-material';

function App() {
  const [tabValue, setTabValue] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterAnchorEl, setFilterAnchorEl] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedPriceRange, setSelectedPriceRange] = useState('all');

  const handleFilterClick = (event) => {
    setFilterAnchorEl(event.currentTarget);
  };

  const handleFilterClose = () => {
    setFilterAnchorEl(null);
  };

  const isFilterMenuOpen = Boolean(filterAnchorEl);

  // Sample product data
  const products = [
    { id: 1, name: 'Diamond Necklace', price: '$2,499', image: 'https://via.placeholder.com/300x300?text=Diamond+Necklace', description: 'Elegant 18k gold with brilliant diamonds' },
    { id: 2, name: 'Gold Bracelet', price: '$899', image: 'https://via.placeholder.com/300x300?text=Gold+Bracelet', description: 'Classic gold bracelet with intricate design' },
    { id: 3, name: 'Pearl Earrings', price: '$449', image: 'https://via.placeholder.com/300x300?text=Pearl+Earrings', description: 'Lustrous pearls in silver setting' },
    { id: 4, name: 'Silver Ring', price: '$299', image: 'https://via.placeholder.com/300x300?text=Silver+Ring', description: 'Sterling silver with modern design' },
    { id: 5, name: 'Ruby Pendant', price: '$1,299', image: 'https://via.placeholder.com/300x300?text=Ruby+Pendant', description: 'Vibrant ruby in white gold setting' },
    { id: 6, name: 'Emerald Bracelet', price: '$1,799', image: 'https://via.placeholder.com/300x300?text=Emerald+Bracelet', description: 'Stunning emeralds in platinum' },
  ];

  const categories = [
    { id: 1, name: 'Necklaces', image: 'https://via.placeholder.com/300x200?text=Necklaces', description: 'Elegant necklaces for every occasion' },
    { id: 2, name: 'Bracelets', image: 'https://via.placeholder.com/300x200?text=Bracelets', description: 'Sophisticated wrist adornments' },
    { id: 3, name: 'Earrings', image: 'https://via.placeholder.com/300x200?text=Earrings', description: 'Beautiful earrings to complement your style' },
    { id: 4, name: 'Rings', image: 'https://via.placeholder.com/300x200?text=Rings', description: 'Timeless rings for special moments' },
    { id: 5, name: 'Pendants', image: 'https://via.placeholder.com/300x200?text=Pendants', description: 'Exquisite pendants and lockets' },
    { id: 6, name: 'Brooches', image: 'https://via.placeholder.com/300x200?text=Brooches', description: 'Classic brooches and pins' },
  ];

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const renderFeatured = () => (
    <Box sx={{ py: 4 }}>
      <Typography variant="h4" component="h2" gutterBottom align="center" sx={{ 
        fontWeight: 300, 
        color: '#1a1a1a',
        mb: 4,
        fontFamily: 'Georgia, serif'
      }}>
        Featured Collection
      </Typography>
      <Grid container spacing={4}>
        {products.map((product) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={product.id}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                border: '1px solid #f0f0f0',
                position: 'relative',
                overflow: 'visible',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
                  '& .product-overlay': {
                    opacity: 1
                  }
                }
              }}
            >
              <Box sx={{ position: 'relative', overflow: 'hidden' }}>
                <CardMedia
                  component="img"
                  height="280"
                  image={product.image}
                  alt={product.name}
                  sx={{ 
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                />
                <Box 
                  className="product-overlay"
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.7) 100%)',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                    display: 'flex',
                    alignItems: 'flex-end',
                    p: 2
                  }}
                >
                  <button className="bg-white text-gray-800 px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-100 transition-colors">
                    View Details
                  </button>
                </Box>
              </Box>
              <CardContent sx={{ flexGrow: 1, textAlign: 'center', p: 3 }}>
                <Typography 
                  gutterBottom 
                  variant="h6" 
                  component="div"
                  sx={{ 
                    fontWeight: 500,
                    color: '#1a1a1a',
                    mb: 1,
                    fontFamily: 'Georgia, serif'
                  }}
                >
                  {product.name}
                </Typography>
                <Typography 
                  variant="body2" 
                  color="text.secondary" 
                  sx={{ 
                    mb: 2,
                    fontStyle: 'italic'
                  }}
                >
                  {product.description}
                </Typography>
                <Typography 
                  variant="h6" 
                  sx={{ 
                    fontWeight: 600,
                    background: 'linear-gradient(45deg, #d4af37, #f4e4bc)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  {product.price}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  const renderCategories = () => (
    <Box sx={{ py: 4 }}>
      <Typography variant="h4" component="h2" gutterBottom align="center" sx={{ 
        fontWeight: 300, 
        color: '#1a1a1a',
        mb: 4,
        fontFamily: 'Georgia, serif'
      }}>
        Shop by Category
      </Typography>
      <Grid container spacing={4}>
        {categories.map((category) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={category.id}>
            <Card 
              sx={{ 
                height: '100%', 
                display: 'flex', 
                flexDirection: 'column',
                transition: 'all 0.3s ease',
                border: '1px solid #f0f0f0',
                cursor: 'pointer',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
                  '& .category-image': {
                    transform: 'scale(1.05)'
                  }
                }
              }}
            >
              <Box sx={{ position: 'relative', overflow: 'hidden', height: 200 }}>
                <CardMedia
                  className="category-image"
                  component="img"
                  height="200"
                  image={category.image}
                  alt={category.name}
                  sx={{ 
                    objectFit: 'cover',
                    transition: 'transform 0.3s ease'
                  }}
                />
                <Box
                  sx={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    bottom: 0,
                    background: 'linear-gradient(135deg, rgba(212,175,55,0.3), rgba(244,228,188,0.3))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  <Diamond sx={{ fontSize: 48, color: 'rgba(255,255,255,0.8)' }} />
                </Box>
              </Box>
              <CardContent sx={{ flexGrow: 1, textAlign: 'center', p: 3 }}>
                <Typography 
                  variant="h6" 
                  component="div"
                  sx={{ 
                    fontWeight: 500,
                    color: '#1a1a1a',
                    mb: 2,
                    fontFamily: 'Georgia, serif'
                  }}
                >
                  {category.name}
                </Typography>
                <Typography 
                  variant="body2" 
                  color="text.secondary"
                  sx={{ fontStyle: 'italic' }}
                >
                  {category.description}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );

  const renderContact = () => (
    <Container maxWidth="md">
      <Paper 
        elevation={0} 
        sx={{ 
          p: 6, 
          mt: 4,
          background: 'linear-gradient(135deg, #fafafa 0%, #f5f5f5 100%)',
          border: '1px solid #e0e0e0'
        }}
      >
        <Typography variant="h4" component="h2" gutterBottom align="center" sx={{ 
          fontWeight: 300, 
          color: '#1a1a1a',
          mb: 2,
          fontFamily: 'Georgia, serif'
        }}>
          Get in Touch
        </Typography>
        <Typography variant="body1" align="center" color="text.secondary" sx={{ mb: 4 }}>
          We'd love to hear from you. Send us a message and we'll respond as soon as possible.
        </Typography>
        <Box component="form" sx={{ mt: 3 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="First Name"
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&:hover fieldset': {
                      borderColor: '#d4af37',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#d4af37',
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Last Name"
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&:hover fieldset': {
                      borderColor: '#d4af37',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#d4af37',
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Email"
                type="email"
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&:hover fieldset': {
                      borderColor: '#d4af37',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#d4af37',
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Message"
                multiline
                rows={4}
                variant="outlined"
                sx={{
                  '& .MuiOutlinedInput-root': {
                    '&:hover fieldset': {
                      borderColor: '#d4af37',
                    },
                    '&.Mui-focused fieldset': {
                      borderColor: '#d4af37',
                    },
                  },
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'center', mt: 2 }}>
                <button 
                  type="submit" 
                  className="bg-gradient-to-r from-yellow-600 to-yellow-500 hover:from-yellow-700 hover:to-yellow-600 text-white font-medium py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Send Message
                </button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Container>
  );

  return (
    <Box sx={{ flexGrow: 1, backgroundColor: '#fafafa' }}>
      {/* Header */}
      <AppBar position="sticky" color="default" elevation={0} sx={{ 
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e0e0e0'
      }}>
        <Toolbar sx={{ py: 1 }}>
          <Typography 
            variant="h4" 
            component="div" 
            sx={{ 
              flexGrow: 1, 
              background: 'linear-gradient(45deg, #d4af37, #f4e4bc)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              fontWeight: 300,
              fontFamily: 'Georgia, serif',
              letterSpacing: 1
            }}
          >
            Charvi Jewellery
          </Typography>
        </Toolbar>
      </AppBar>

      {/* Hero Section with Search */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)',
          py: 8,
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'radial-gradient(circle at center, rgba(212,175,55,0.1) 0%, transparent 70%)',
          }
        }}
      >
        <Container maxWidth="md">
          <Typography 
            variant="h2" 
            component="h1" 
            sx={{ 
              color: '#ffffff',
              fontWeight: 300,
              mb: 2,
              fontFamily: 'Georgia, serif',
              letterSpacing: 2
            }}
          >
            Discover Timeless Elegance
          </Typography>
          <Typography 
            variant="h6" 
            sx={{ 
              color: '#d4af37',
              mb: 6,
              fontWeight: 400,
              fontStyle: 'italic'
            }}
          >
            Find your perfect piece from our exquisite collection
          </Typography>
          
          {/* Centered Search Bar with Filter */}
          <Box sx={{ maxWidth: 700, mx: 'auto', position: 'relative', zIndex: 1 }}>
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
              <TextField
                fullWidth
                placeholder="Search for exquisite jewelry..."
                variant="outlined"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <SearchIcon sx={{ color: '#d4af37' }} />
                    </InputAdornment>
                  ),
                  sx: {
                    backgroundColor: 'rgba(255,255,255,0.95)',
                    borderRadius: '50px',
                    height: 56,
                    px: 2,
                    fontSize: '16px',
                    '&:hover': {
                      backgroundColor: 'rgba(255,255,255,1)',
                    },
                    '&.Mui-focused': {
                      backgroundColor: 'rgba(255,255,255,1)',
                      boxShadow: '0 0 0 2px rgba(212,175,55,0.3)',
                    },
                  }
                }}
                sx={{
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '50px',
                    '& fieldset': {
                      border: 'none',
                    },
                    '&:hover fieldset': {
                      border: 'none',
                    },
                    '&.Mui-focused fieldset': {
                      border: 'none',
                    },
                  },
                }}
              />
              <Button
                variant="outlined"
                startIcon={<FilterIcon />}
                onClick={handleFilterClick}
                sx={{
                  borderRadius: '50px',
                  borderColor: '#d4af37',
                  color: '#d4af37',
                  backgroundColor: 'rgba(255,255,255,0.95)',
                  minWidth: '120px',
                  height: 56,
                  px: 3,
                  '&:hover': {
                    backgroundColor: '#d4af37',
                    color: 'white',
                    borderColor: '#d4af37',
                  },
                }}
              >
                Filter
              </Button>
            </Box>
            
            {/* Filter Dropdown Menu */}
            <Menu
              anchorEl={filterAnchorEl}
              open={isFilterMenuOpen}
              onClose={handleFilterClose}
              PaperProps={{
                sx: {
                  mt: 1,
                  minWidth: 280,
                  borderRadius: 2,
                  border: '1px solid #e0e0e0',
                  boxShadow: '0 8px 32px rgba(0,0,0,0.1)',
                }
              }}
            >
              <Box sx={{ p: 3 }}>
                <Typography variant="h6" sx={{ mb: 2, color: '#1a1a1a', fontFamily: 'Georgia, serif' }}>
                  Filters
                </Typography>
                
                {/* Category Filter */}
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: '#666' }}>
                  Category
                </Typography>
                <FormControl fullWidth size="small" sx={{ mb: 3 }}>
                  <Select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    sx={{
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#e0e0e0',
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#d4af37',
                      },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#d4af37',
                      },
                    }}
                  >
                    <MenuItem value="all">All Categories</MenuItem>
                    <MenuItem value="necklaces">Necklaces</MenuItem>
                    <MenuItem value="bracelets">Bracelets</MenuItem>
                    <MenuItem value="earrings">Earrings</MenuItem>
                    <MenuItem value="rings">Rings</MenuItem>
                    <MenuItem value="pendants">Pendants</MenuItem>
                  </Select>
                </FormControl>

                {/* Price Range Filter */}
                <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: '#666' }}>
                  Price Range
                </Typography>
                <FormControl fullWidth size="small" sx={{ mb: 3 }}>
                  <Select
                    value={selectedPriceRange}
                    onChange={(e) => setSelectedPriceRange(e.target.value)}
                    sx={{
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#e0e0e0',
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#d4af37',
                      },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: '#d4af37',
                      },
                    }}
                  >
                    <MenuItem value="all">All Prices</MenuItem>
                    <MenuItem value="0-500">Under $500</MenuItem>
                    <MenuItem value="500-1000">$500 - $1,000</MenuItem>
                    <MenuItem value="1000-2000">$1,000 - $2,000</MenuItem>
                    <MenuItem value="2000+">Above $2,000</MenuItem>
                  </Select>
                </FormControl>

                {/* Active Filters Display */}
                {(selectedCategory !== 'all' || selectedPriceRange !== 'all') && (
                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: '#666' }}>
                      Active Filters
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {selectedCategory !== 'all' && (
                        <Chip
                          label={selectedCategory}
                          onDelete={() => setSelectedCategory('all')}
                          size="small"
                          sx={{
                            backgroundColor: '#d4af37',
                            color: 'white',
                            '& .MuiChip-deleteIcon': {
                              color: 'white',
                            },
                          }}
                        />
                      )}
                      {selectedPriceRange !== 'all' && (
                        <Chip
                          label={selectedPriceRange}
                          onDelete={() => setSelectedPriceRange('all')}
                          size="small"
                          sx={{
                            backgroundColor: '#d4af37',
                            color: 'white',
                            '& .MuiChip-deleteIcon': {
                              color: 'white',
                            },
                          }}
                        />
                      )}
                    </Box>
                  </Box>
                )}

                <Button
                  fullWidth
                  variant="contained"
                  onClick={handleFilterClose}
                  sx={{
                    backgroundColor: '#d4af37',
                    '&:hover': {
                      backgroundColor: '#b8941f',
                    },
                    borderRadius: '50px',
                    py: 1,
                  }}
                >
                  Apply Filters
                </Button>
              </Box>
            </Menu>
          </Box>
        </Container>
      </Box>

      {/* Navigation Tabs */}
      <AppBar position="sticky" color="default" elevation={1} sx={{ 
        backgroundColor: '#ffffff',
        borderBottom: '1px solid #e0e0e0',
        top: { xs: 'auto', sm: 'auto' }
      }}>
        <Container maxWidth="xl">
          <Tabs 
            value={tabValue} 
            onChange={handleTabChange} 
            textColor="inherit"
            indicatorColor="primary"
            sx={{ 
              flexGrow: 1,
              '& .MuiTab-root': {
                textTransform: 'none',
                fontSize: '16px',
                fontWeight: 500,
                color: '#666',
                '&.Mui-selected': {
                  color: '#d4af37',
                },
              },
              '& .MuiTabs-indicator': {
                backgroundColor: '#d4af37',
                height: 3,
              }
            }}
          >
            <Tab label="Featured" />
            <Tab label="Categories" />
            <Tab label="Contact Us" />
          </Tabs>
        </Container>
      </AppBar>

      {/* Content Area */}
      <Container maxWidth="xl" sx={{ py: 4 }}>
        {tabValue === 0 && renderFeatured()}
        {tabValue === 1 && renderCategories()}
        {tabValue === 2 && renderContact()}
      </Container>
    </Box>
  );
}

export default App;
