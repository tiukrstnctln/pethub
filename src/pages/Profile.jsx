import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SidebarProfile from '../components/SidebarProfile';
import './Profile.css';

const Profile = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [reviewRating, setReviewRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [hoverRating, setHoverRating] = useState(0);
  const [editingReviewId, setEditingReviewId] = useState(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [selectedServiceFilter, setSelectedServiceFilter] = useState('All Services');
  
  // Notifications state
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Appointment Tomorrow!',
      message: "Bella's grooming appointment is tomorrow at 10:00 AM",
      time: '2 hours ago',
      read: false,
      icon: '📅'
    },
    {
      id: 2,
      title: 'Booking Confirmed',
      message: 'Your Pet Café reservation for Dec 25 has been confirmed',
      time: '1 day ago',
      read: false,
      icon: '✅'
    },
    {
      id: 3,
      title: 'Rate Your Experience',
      message: "How was Max's birthday party? Leave a review!",
      time: '3 days ago',
      read: false,
      icon: '⭐'
    },
    {
      id: 4,
      title: 'Order Completed',
      message: 'We delivered your order on 2024-01-01',
      time: '5 days ago',
      read: true,
      icon: '📦'
    }
  ]);

  // User data
  const user = {
    name: 'Sarah Chen',
    email: 'sarah.chen@email.com',
    phone: '+63 912 345 6789',
    memberSince: '2023',
    avatar: '/src/assets/user-avatar.jpg',
    petCount: 3,
    pets: [
      { name: 'Bella', type: 'Golden Retriever', avatar: '🐕' },
      { name: 'Max', type: 'Shih Tzu', avatar: '🐕' },
      { name: 'Luna', type: 'Persian Cat', avatar: '🐈' }
    ]
  };

  // Stats data
  const stats = {
    upcoming: 3,
    completed: 12,
    orders: 8,
    reviews: 5,
    averageRating: 4.7,
    totalReviews: 10,
    fiveStarCount: 7,
    fourStarCount: 2,
    threeStarCount: 1,
    twoStarCount: 0,
    oneStarCount: 0,
    recommendedPercent: 70,
    verifiedCount: 7
  };

  // Upcoming bookings
  const [upcomingBookings, setUpcomingBookings] = useState([
    {
      id: 1,
      service: 'Full Grooming Package',
      serviceType: 'grooming',
      petName: 'Bella',
      petBreed: 'Golden Retriever',
      date: 'Dec 20, 2024',
      time: '10:00 AM',
      status: 'Confirmed',
      price: '₱850 - ₱1,200',
      note: '*Price may vary depending on pet size/condition',
      image: '/src/assets/bella.jpg'
    },
    {
      id: 2,
      service: 'Pet Boarding',
      serviceType: 'boarding',
      petName: 'Max',
      petBreed: 'Shih Tzu',
      date: 'Dec 22, 2024',
      time: '9:00 AM',
      status: 'Confirmed',
      price: '₱500/night',
      note: '* Price may vary depending on pet size/condition',
      image: '/src/assets/max.jpg'
    },
    {
      id: 3,
      service: 'Pet Café Reservation',
      serviceType: 'petcafe',
      petName: 'Luna',
      petBreed: 'Persian Cat',
      date: 'Dec 25, 2024',
      time: '2:00 PM',
      status: 'Confirmed',
      price: '₱299 entry',
      note: '* Price may vary depending on pet size/condition',
      image: '/src/assets/luna.jpg'
    }
  ]);

  // Past bookings
  const [pastBookings, setPastBookings] = useState([
    {
      id: 4,
      service: 'Full Grooming Package',
      serviceType: 'grooming',
      petName: 'Bella',
      petBreed: 'Golden Retriever',
      date: 'Dec 5, 2024',
      time: '11:00 AM',
      status: 'Completed',
      price: '₱950',
      rating: 4,
      reviewed: true
    },
    {
      id: 5,
      service: 'Pet Birthday Package',
      serviceType: 'bdaypawty',
      petName: 'Max',
      petBreed: 'Shih Tzu',
      date: 'Nov 28, 2024',
      time: '2:00 PM',
      status: 'Completed',
      price: '₱2,500',
      rating: 3,
      reviewed: true
    },
    {
      id: 6,
      service: 'Pet Café Visit',
      serviceType: 'petcafe',
      petName: 'Luna',
      petBreed: 'Persian Cat',
      date: 'Nov 20, 2024',
      time: '3:00 PM',
      status: 'Completed',
      price: '₱299',
      rating: 4,
      reviewed: true
    }
  ]);

  // Order history
  const [orderHistory, setOrderHistory] = useState([
    {
      id: 'ORD-2024-001',
      date: 'Dec 15, 2024',
      items: [
        { name: 'Premium Dog Food (5kg)', quantity: 1, price: '₱850' },
        { name: 'Chew Toys Set', quantity: 1, price: '₱600' }
      ],
      subtotal: '₱1,450',
      shipping: '₱50',
      total: '₱1,500',
      status: 'Paid',
      deliveryStatus: 'Completed',
      trackingNumber: 'TRK123456789'
    },
    {
      id: 'ORD-2024-002',
      date: 'Dec 10, 2024',
      items: [
        { name: 'Cat Litter (10L)', quantity: 1, price: '₱450' },
        { name: 'Scratching Post', quantity: 1, price: '₱440' }
      ],
      subtotal: '₱890',
      shipping: '₱0',
      total: '₱890',
      status: 'Paid',
      deliveryStatus: 'Completed',
      trackingNumber: 'TRK987654321'
    },
    {
      id: 'ORD-2024-003',
      date: 'Dec 18, 2024',
      items: [
        { name: 'Pet Shampoo', quantity: 1, price: '₱250' },
        { name: 'Grooming Brush', quantity: 1, price: '₱180' },
        { name: 'Nail Clipper', quantity: 1, price: '₱220' }
      ],
      subtotal: '₱650',
      shipping: '₱50',
      total: '₱700',
      status: 'Pending',
      deliveryStatus: 'Processing',
      trackingNumber: null
    }
  ]);

  // User reviews
  const [userReviews, setUserReviews] = useState([
    {
      id: 1,
      service: 'Full Grooming Package',
      serviceType: 'grooming',
      petName: 'Bella',
      petBreed: 'Golden Retriever',
      date: 'Dec 5, 2024',
      rating: 5,
      comment: 'Amazing service! Bella came out looking like a superstar. The groomers were so gentle and patient with her.',
      editable: true
    },
    {
      id: 2,
      service: 'Pet Café Visit',
      serviceType: 'petcafe',
      petName: 'Luna',
      petBreed: 'Persian Cat',
      date: 'Nov 20, 2024',
      rating: 5,
      comment: 'Great atmosphere and the staff was very welcoming. Luna loved the cat-friendly treats!',
      editable: true
    }
  ]);

  // Community reviews stats
  const communityStats = {
    averageRating: 4.7,
    totalReviews: 10,
    fiveStarCount: 7,
    fourStarCount: 2,
    threeStarCount: 1,
    twoStarCount: 0,
    oneStarCount: 0,
    recommendedPercent: 70,
    verifiedCount: 7,
    reviewsByService: [
      { service: 'All Services', count: 10 },
      { service: 'Full Grooming Package', count: 4 },
      { service: 'Pet Boarding', count: 2 },
      { service: 'Pet Birthday Package', count: 2 },
      { service: 'Pet Café Reservation', count: 2 }
    ]
  };

  // Community reviews
  const [communityReviews, setCommunityReviews] = useState([
    {
      id: 1,
      author: 'Maria M.',
      service: 'Full Grooming Package',
      petBreed: 'Golden Retriever',
      date: 'Dec 15, 2024',
      rating: 5.0,
      comment: 'Excellent service! Very professional and caring staff. My Golden Retriever loved the experience!',
      helpful: 12
    },
    {
      id: 2,
      author: 'John D.',
      service: 'Pet Boarding',
      petBreed: 'Labrador',
      date: 'Dec 12, 2024',
      rating: 4.5,
      comment: 'Great facility, my dog was well taken care of. The 24/7 CCTV gave us peace of mind.',
      helpful: 8
    },
    {
      id: 3,
      author: 'Anna L.',
      service: 'Pet Birthday Package',
      petBreed: 'Pomeranian',
      date: 'Dec 10, 2024',
      rating: 5.0,
      comment: 'Such a memorable birthday party for our fur baby! The decorations and cake were amazing.',
      helpful: 15
    },
    {
      id: 4,
      author: 'Mike R.',
      service: 'Pet Café Reservation',
      petBreed: 'Siamese Cat',
      date: 'Dec 8, 2024',
      rating: 4.0,
      comment: 'Cozy atmosphere and great treats for both humans and pets. Will definitely come back!',
      helpful: 6
    }
  ]);

  // Navigation functions
  const handleReschedule = (bookingId) => {
    const booking = upcomingBookings.find(b => b.id === bookingId);
    
    switch(booking.serviceType) {
      case 'grooming':
        navigate('/booking', { state: { service: 'grooming', booking } });
        break;
      case 'boarding':
        navigate('/boarding/book', { state: { booking } });
        break;
      case 'petcafe':
        navigate('/petcafe/reservation', { state: { booking } });
        break;
      default:
        navigate('/booking', { state: { booking } });
    }
  };

  const handleCancel = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking?')) {
      setUpcomingBookings(upcomingBookings.filter(b => b.id !== bookingId));
      alert('Booking cancelled successfully!');
    }
  };

  const handleBookAgain = (pastBooking) => {
    switch(pastBooking.serviceType) {
      case 'grooming':
        navigate('/booking', { state: { service: 'grooming', petName: pastBooking.petName } });
        break;
      case 'boarding':
        navigate('/boarding/book', { state: { petName: pastBooking.petName } });
        break;
      case 'bdaypawty':
        navigate('/bookpawty', { state: { petName: pastBooking.petName } });
        break;
      case 'petcafe':
        navigate('/petcafe/reservation', { state: { petName: pastBooking.petName } });
        break;
      default:
        navigate('/booking');
    }
  };

  const handleLeaveReview = (booking) => {
    setSelectedBooking(booking);
    setReviewRating(0);
    setReviewText('');
    setEditingReviewId(null);
    setShowReviewForm(true);
  };

  const handleEditReview = (reviewId) => {
    const review = userReviews.find(r => r.id === reviewId);
    setSelectedBooking(review);
    setReviewRating(review.rating);
    setReviewText(review.comment);
    setEditingReviewId(reviewId);
    setShowReviewForm(true);
  };

  const handleDeleteReview = (reviewId) => {
    if (window.confirm('Are you sure you want to delete this review?')) {
      setUserReviews(userReviews.filter(r => r.id !== reviewId));
      alert('Review deleted successfully!');
    }
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();
    
    if (reviewRating === 0) {
      alert('Please select a rating!');
      return;
    }

    if (editingReviewId) {
      setUserReviews(userReviews.map(review => 
        review.id === editingReviewId 
          ? { ...review, rating: reviewRating, comment: reviewText, date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) }
          : review
      ));
      alert('Review updated successfully!');
    } else {
      const newReview = {
        id: userReviews.length + 3,
        service: selectedBooking.service,
        serviceType: selectedBooking.serviceType,
        petName: selectedBooking.petName,
        petBreed: selectedBooking.petBreed,
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
        rating: reviewRating,
        comment: reviewText,
        editable: true
      };
      setUserReviews([...userReviews, newReview]);
      
      setPastBookings(pastBookings.map(booking => 
        booking.id === selectedBooking.id 
          ? { ...booking, reviewed: true }
          : booking
      ));
      
      alert('Thank you for your review!');
    }
    
    setShowReviewForm(false);
    setReviewRating(0);
    setReviewText('');
    setEditingReviewId(null);
  };

  const handleViewOrderDetails = (orderId) => {
    navigate(`/order/${orderId}`);
  };

  const handleTrackOrder = (orderId) => {
    navigate(`/track-order/${orderId}`);
  };

  const handleReorder = (order) => {
    navigate('/checkout', { state: { items: order.items } });
  };

  const handleViewServiceDetails = (booking) => {
    switch(booking.serviceType) {
      case 'grooming':
        navigate('/grooming');
        break;
      case 'boarding':
        navigate('/boarding');
        break;
      case 'bdaypawty':
        navigate('/bdaypawty');
        break;
      case 'petcafe':
        navigate('/petcafe');
        break;
      default:
        navigate('/services');
    }
  };

  const handleHelpful = (reviewId) => {
    setCommunityReviews(communityReviews.map(review =>
      review.id === reviewId
        ? { ...review, helpful: review.helpful + 1 }
        : review
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to sign out?')) {
      localStorage.removeItem('user');
      navigate('/');
    }
  };

  return (
    <div className="profile-page">
      {/* Main Content with Sidebar */}
      <div className="profile-main-layout">
        {/* Sidebar */}
        <SidebarProfile 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          user={user}
          stats={stats}
          unreadCount={unreadCount}
          onLogout={handleLogout}
        />

        {/* Content Area */}
        <div className="profile-content-wrapper">
          {/* Welcome Banner - Now inside the content area */}
          <div className="welcome-section">
            <div className="welcome-content">
              <div className="welcome-text">
                <h1>My Pet Care Journey</h1>
                <p>Welcome back, {user.name}! Here's what's happening with your furry friends ❤️</p>
              </div>
              <div className="pet-avatars">
                {user.pets.map(pet => (
                  <div key={pet.name} className="pet-avatar">
                    <span>{pet.avatar}</span>
                    <span className="pet-name">{pet.name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="profile-content-area">
            {/* Stats Cards */}
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">📅</div>
                <div className="stat-number">{stats.upcoming}</div>
                <div className="stat-label">Upcoming</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">✅</div>
                <div className="stat-number">{stats.completed}</div>
                <div className="stat-label">Completed</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📦</div>
                <div className="stat-number">{stats.orders}</div>
                <div className="stat-label">Orders</div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">⭐</div>
                <div className="stat-number">{stats.reviews}</div>
                <div className="stat-label">Reviews</div>
              </div>
            </div>

            {/* Tab Content */}
            <div className="tab-content">
              
              {/* OVERVIEW TAB */}
              {activeTab === 'overview' && (
                <div className="overview-tab">
                  <div className="overview-grid">

                    {/* Next Upcoming Booking */}
                    {upcomingBookings.length > 0 && (
                      <div className="next-booking-card">
                        <h3>Next Upcoming</h3>
                        <div className="next-booking-content">
                          <div className="next-booking-service">{upcomingBookings[0].service}</div>
                          <div className="next-booking-pet">{upcomingBookings[0].petName} • {upcomingBookings[0].petBreed}</div>
                          <div className="next-booking-datetime">
                            {upcomingBookings[0].date} at {upcomingBookings[0].time}
                          </div>
                          <div className="next-booking-actions">
                            <button className="btn-view" onClick={() => handleViewServiceDetails(upcomingBookings[0])}>
                              View Details
                            </button>
                            <button className="btn-reschedule-small" onClick={() => handleReschedule(upcomingBookings[0].id)}>
                              Reschedule
                            </button>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Recent Activity */}
                    <div className="recent-activity-card">
                      <h3>Recent Activity</h3>
                      <div className="activity-list">
                        <div className="activity-item">
                          <span className="activity-icon">✅</span>
                          <div className="activity-details">
                            <span className="activity-text">Completed grooming for Bella</span>
                            <span className="activity-time">2 days ago</span>
                          </div>
                        </div>
                        <div className="activity-item">
                          <span className="activity-icon">📦</span>
                          <div className="activity-details">
                            <span className="activity-text">Order ORD-2024-003 is processing</span>
                            <span className="activity-time">3 days ago</span>
                          </div>
                        </div>
                        <div className="activity-item">
                          <span className="activity-icon">⭐</span>
                          <div className="activity-details">
                            <span className="activity-text">You left a review for Pet Café</span>
                            <span className="activity-time">5 days ago</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Upcoming Preview */}
                    <div className="upcoming-preview-card">
                      <div className="section-header">
                        <h3>Upcoming Bookings</h3>
                        <button className="view-all-btn" onClick={() => setActiveTab('upcoming')}>View All</button>
                      </div>
                      {upcomingBookings.slice(0, 2).map(booking => (
                        <div key={booking.id} className="preview-item">
                          <div className="preview-icon">📋</div>
                          <div className="preview-content">
                            <div className="preview-title">{booking.service}</div>
                            <div className="preview-subtitle">{booking.petName} • {booking.date}</div>
                          </div>
                          <span className="status-badge-small confirmed">{booking.status}</span>
                        </div>
                      ))}
                    </div>

                    {/* Recent Orders Preview */}
                    <div className="recent-orders-preview-card">
                      <div className="section-header">
                        <h3>Recent Orders</h3>
                        <button className="view-all-btn" onClick={() => setActiveTab('orders')}>View All</button>
                      </div>
                      {orderHistory.slice(0, 2).map(order => (
                        <div key={order.id} className="preview-item">
                          <div className="preview-icon">📦</div>
                          <div className="preview-content">
                            <div className="preview-title">{order.id}</div>
                            <div className="preview-subtitle">{order.items.length} items • {order.date}</div>
                          </div>
                          <span className={`status-badge-small ${order.deliveryStatus.toLowerCase()}`}>
                            {order.deliveryStatus}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* UPCOMING BOOKINGS TAB */}
              {activeTab === 'upcoming' && (
                <div className="upcoming-tab">
                  <div className="tab-header">
                    <h2>Upcoming Bookings</h2>
                    <p>You have {upcomingBookings.length} upcoming appointment{upcomingBookings.length !== 1 ? 's' : ''}</p>
                  </div>
                  
                  {upcomingBookings.length > 0 ? (
                    <div className="bookings-list">
                      {upcomingBookings.map(booking => (
                        <div key={booking.id} className="booking-card">
                          <div className="booking-card-header">
                            <div className="booking-service-info">
                              <h3>{booking.service}</h3>
                              <span className="status-badge confirmed">{booking.status}</span>
                            </div>
                            <button className="btn-view-service" onClick={() => handleViewServiceDetails(booking)}>
                              View Service
                            </button>
                          </div>
                          
                          <div className="booking-card-body">
                            <div className="booking-pet-details">
                              <div className="pet-avatar-small">
                                {booking.petName.charAt(0)}
                              </div>
                              <div>
                                <div className="pet-name-large">{booking.petName}</div>
                                <div className="pet-breed">{booking.petBreed}</div>
                              </div>
                            </div>
                            
                            <div className="booking-datetime-details">
                              <div className="datetime-item">
                                <span className="datetime-label">Date:</span>
                                <span className="datetime-value">{booking.date}</span>
                              </div>
                              <div className="datetime-item">
                                <span className="datetime-label">Time:</span>
                                <span className="datetime-value">{booking.time}</span>
                              </div>
                            </div>
                            
                            <div className="booking-price-details">
                              <span className="price-label">Estimated Price:</span>
                              <span className="price-value-large">{booking.price}</span>
                            </div>
                            
                            {booking.note && (
                              <p className="booking-note">{booking.note}</p>
                            )}
                          </div>
                          
                          <div className="booking-card-footer">
                            <button 
                              className="btn-reschedule"
                              onClick={() => handleReschedule(booking.id)}
                            >
                              Reschedule
                            </button>
                            <button 
                              className="btn-cancel"
                              onClick={() => handleCancel(booking.id)}
                            >
                              Cancel Booking
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <div className="empty-icon">📅</div>
                      <h3>No Upcoming Bookings</h3>
                      <p>Ready to pamper your pet? Book a service now!</p>
                      <button className="btn-book-now" onClick={() => navigate('/services')}>
                        Browse Services
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* PAST BOOKINGS TAB */}
              {activeTab === 'past' && (
                <div className="past-tab">
                  <div className="tab-header">
                    <h2>Past Bookings</h2>
                    <p>Your completed appointments</p>
                  </div>
                  
                  {pastBookings.length > 0 ? (
                    <div className="past-bookings-list">
                      {pastBookings.map(booking => (
                        <div key={booking.id} className="past-booking-card">
                          <div className="past-booking-header">
                            <h3>{booking.service}</h3>
                            <span className="status-badge completed">{booking.status}</span>
                          </div>
                          
                          <div className="past-booking-body">
                            <div className="past-booking-info">
                              <div className="past-booking-pet">
                                <span className="pet-name">{booking.petName}</span>
                                <span className="pet-breed">• {booking.petBreed}</span>
                              </div>
                              <div className="past-booking-date">{booking.date}</div>
                            </div>
                            
                            <div className="past-booking-price">
                              <span className="price-label">Paid:</span>
                              <span className="price-value">{booking.price}</span>
                            </div>
                            
                            {booking.rating && (
                              <div className="past-booking-rating">
                                <span className="rating-stars">{'⭐'.repeat(booking.rating)}</span>
                                <span className="rating-text">{booking.rating}.0 / 5.0</span>
                              </div>
                            )}
                          </div>
                          
                          <div className="past-booking-footer">
                            <button 
                              className="btn-book-again"
                              onClick={() => handleBookAgain(booking)}
                            >
                              Book Again
                            </button>
                            {!booking.reviewed && (
                              <button 
                                className="btn-leave-review"
                                onClick={() => handleLeaveReview(booking)}
                              >
                                Leave Review
                              </button>
                            )}
                            <button 
                              className="btn-view-details"
                              onClick={() => handleViewServiceDetails(booking)}
                            >
                              View Details
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <div className="empty-icon">✅</div>
                      <h3>No Past Bookings Yet</h3>
                      <p>Your completed appointments will appear here</p>
                    </div>
                  )}
                </div>
              )}

              {/* ORDERS TAB */}
              {activeTab === 'orders' && (
                <div className="orders-tab">
                  <div className="tab-header">
                    <h2>Order History</h2>
                    <p>Your purchases from our shop</p>
                  </div>
                  
                  {orderHistory.length > 0 ? (
                    <div className="orders-list">
                      {orderHistory.map(order => (
                        <div key={order.id} className="order-card">
                          <div className="order-card-header">
                            <div className="order-id-section">
                              <span className="order-id-label">Order</span>
                              <span className="order-id-value">{order.id}</span>
                            </div>
                            <div className="order-date">{order.date}</div>
                            <span className={`order-status-badge ${order.deliveryStatus.toLowerCase()}`}>
                              {order.deliveryStatus}
                            </span>
                          </div>
                          
                          <div className="order-card-body">
                            <div className="order-items-list">
                              {order.items.map((item, idx) => (
                                <div key={idx} className="order-item">
                                  <span className="item-name">{item.name}</span>
                                  <div className="item-details">
                                    <span className="item-quantity">x{item.quantity}</span>
                                    <span className="item-price">{item.price}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                            
                            <div className="order-summary">
                              <div className="summary-row">
                                <span>Subtotal:</span>
                                <span>{order.subtotal}</span>
                              </div>
                              <div className="summary-row">
                                <span>Shipping:</span>
                                <span>{order.shipping}</span>
                              </div>
                              <div className="summary-row total">
                                <span>Total:</span>
                                <span>{order.total}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="order-card-footer">
                            {order.trackingNumber && (
                              <button 
                                className="btn-track-order"
                                onClick={() => handleTrackOrder(order.id)}
                              >
                                Track Order
                              </button>
                            )}
                            <button 
                              className="btn-view-details"
                              onClick={() => handleViewOrderDetails(order.id)}
                            >
                              View Details
                            </button>
                            <button 
                              className="btn-reorder"
                              onClick={() => handleReorder(order)}
                            >
                              Reorder
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="empty-state">
                      <div className="empty-icon">📦</div>
                      <h3>No Orders Yet</h3>
                      <p>Visit our shop to find great products for your pets!</p>
                      <button className="btn-shop-now" onClick={() => navigate('/shop')}>
                        Shop Now
                      </button>
                    </div>
                  )}
                </div>
              )}

              {/* MY REVIEWS TAB */}
              {activeTab === 'reviews' && (
                <div className="reviews-tab">
                  <div className="tab-header">
                    <h2>My Reviews</h2>
                    <p>You've written {userReviews.length} review{userReviews.length !== 1 ? 's' : ''}</p>
                  </div>
                  
                  {!showReviewForm ? (
                    userReviews.length > 0 ? (
                      <div className="my-reviews-list">
                        {userReviews.map(review => (
                          <div key={review.id} className="review-card">
                            <div className="review-card-header">
                              <div>
                                <h3>{review.service}</h3>
                                <div className="review-meta">
                                  <span className="review-pet">{review.petName} • {review.petBreed}</span>
                                  <span className="review-date">{review.date}</span>
                                </div>
                              </div>
                              <div className="review-rating-display">
                                <span className="rating-stars">{'⭐'.repeat(review.rating)}</span>
                                <span className="rating-number">{review.rating}.0</span>
                              </div>
                            </div>
                            <p className="review-comment">"{review.comment}"</p>
                            <div className="review-actions">
                              <button 
                                className="btn-edit-review"
                                onClick={() => handleEditReview(review.id)}
                              >
                                Edit Review
                              </button>
                              <button 
                                className="btn-delete-review"
                                onClick={() => handleDeleteReview(review.id)}
                              >
                                Delete
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="empty-state">
                        <div className="empty-icon">⭐</div>
                        <h3>No Reviews Yet</h3>
                        <p>Share your experience with the community!</p>
                      </div>
                    )
                  ) : (
                    <div className="review-form-container">
                      <div className="review-form-header">
                        <h3>{editingReviewId ? 'Edit Your Review' : 'Leave a Review'}</h3>
                        <button 
                          className="btn-close-form"
                          onClick={() => {
                            setShowReviewForm(false);
                            setEditingReviewId(null);
                          }}
                        >
                          ✕
                        </button>
                      </div>
                      <p className="review-service-info">
                        How was your {selectedBooking?.service} experience?
                      </p>
                      
                      <form onSubmit={handleSubmitReview} className="review-form">
                        <div className="rating-selector">
                          <div className="stars-container">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <span
                                key={star}
                                className={`star ${star <= (hoverRating || reviewRating) ? 'active' : ''}`}
                                onClick={() => setReviewRating(star)}
                                onMouseEnter={() => setHoverRating(star)}
                                onMouseLeave={() => setHoverRating(0)}
                              >
                                ⭐
                              </span>
                            ))}
                          </div>
                          <p className="rating-text">Click to rate</p>
                        </div>

                        <div className="form-group">
                          <label htmlFor="review">Your Review <span className="optional">(Optional)</span></label>
                          <textarea
                            id="review"
                            rows="5"
                            placeholder="Share your experience with us..."
                            value={reviewText}
                            onChange={(e) => setReviewText(e.target.value)}
                          ></textarea>
                        </div>

                        <div className="form-actions">
                          <button type="submit" className="btn-submit-review">
                            {editingReviewId ? 'Update Review' : 'Submit Review'}
                          </button>
                        </div>
                      </form>
                    </div>
                  )}
                </div>
              )}

              {/* COMMUNITY TAB */}
              {activeTab === 'community' && (
                <div className="community-tab">
                  <div className="tab-header">
                    <h2>Community Reviews</h2>
                    <p>See what other pet parents are saying</p>
                  </div>
                  
                  <div className="community-stats-grid">
                    <div className="community-stat-card main">
                      <div className="average-rating-large">{communityStats.averageRating}</div>
                      <div className="rating-stars">
                        {'⭐'.repeat(5)}
                      </div>
                      <div className="rating-label">Average Rating</div>
                      <div className="review-count">{communityStats.totalReviews} reviews</div>
                    </div>
                    
                    <div className="community-stat-card">
                      <div className="stat-icon">⭐</div>
                      <div className="stat-number-large">{communityStats.fiveStarCount}</div>
                      <div className="stat-label">5-Star Reviews</div>
                      <div className="stat-sub">{communityStats.recommendedPercent}% recommend us</div>
                    </div>
                    
                    <div className="community-stat-card">
                      <div className="stat-icon">✓</div>
                      <div className="stat-number-large">{communityStats.verifiedCount}</div>
                      <div className="stat-label">Verified Reviews</div>
                      <div className="stat-sub">From real customers</div>
                    </div>
                  </div>

                  <div className="rating-breakdown">
                    <h3>Rating Breakdown</h3>
                    <div className="rating-bars">
                      <div className="rating-bar-item">
                        <span className="rating-label">5 stars</span>
                        <div className="rating-bar-container">
                          <div className="rating-bar" style={{ width: `${(communityStats.fiveStarCount / communityStats.totalReviews) * 100}%` }}></div>
                        </div>
                        <span className="rating-count">{communityStats.fiveStarCount}</span>
                      </div>
                      <div className="rating-bar-item">
                        <span className="rating-label">4 stars</span>
                        <div className="rating-bar-container">
                          <div className="rating-bar" style={{ width: `${(communityStats.fourStarCount / communityStats.totalReviews) * 100}%` }}></div>
                        </div>
                        <span className="rating-count">{communityStats.fourStarCount}</span>
                      </div>
                      <div className="rating-bar-item">
                        <span className="rating-label">3 stars</span>
                        <div className="rating-bar-container">
                          <div className="rating-bar" style={{ width: `${(communityStats.threeStarCount / communityStats.totalReviews) * 100}%` }}></div>
                        </div>
                        <span className="rating-count">{communityStats.threeStarCount}</span>
                      </div>
                    </div>
                  </div>

                  <div className="reviews-by-service">
                    <h3>Reviews by Service</h3>
                    <div className="service-filter">
                      {communityStats.reviewsByService.map((service, index) => (
                        <button 
                          key={index} 
                          className={`service-filter-btn ${selectedServiceFilter === service.service ? 'active' : ''}`}
                          onClick={() => setSelectedServiceFilter(service.service)}
                        >
                          {service.service} ({service.count})
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="all-community-reviews">
                    <h3>All Customer Reviews</h3>
                    {communityReviews
                      .filter(review => selectedServiceFilter === 'All Services' || review.service === selectedServiceFilter)
                      .map(review => (
                        <div key={review.id} className="community-review-card">
                          <div className="community-review-header">
                            <div>
                              <span className="review-author">{review.author}</span>
                              <span className="review-service-tag">{review.service}</span>
                              <span className="review-pet-breed">• {review.petBreed}</span>
                            </div>
                            <span className="review-date">{review.date}</span>
                          </div>
                          <div className="community-review-rating">
                            <span className="rating-stars">{'⭐'.repeat(Math.floor(review.rating))}</span>
                            <span className="rating-number">{review.rating}</span>
                          </div>
                          <p className="community-review-comment">"{review.comment}"</p>
                          <div className="review-helpful">
                            <button 
                              className="btn-helpful"
                              onClick={() => handleHelpful(review.id)}
                            >
                              👍 Helpful ({review.helpful})
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;