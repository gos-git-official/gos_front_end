import React from 'react';

const FinanceCourses = () => {
  const styles = {
    container: {
      padding: '32px',
      backgroundColor: '#f9fafb'
    },
    header: {
      textAlign: 'center',
      marginBottom: '40px'
    },
    title: {
      fontSize: '36px',
      fontWeight: 'bold',
      color: '#1f2937',
      marginBottom: '8px'
    },
    subtitle: {
      fontSize: '18px',
      color: '#6b7280'
    },
    coursesGrid: {
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
      gap: '24px',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    courseCard: {
      backgroundColor: 'white',
      borderRadius: '12px',
      boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
      overflow: 'hidden',
      transition: 'transform 0.3s, box-shadow 0.3s'
    },
    courseImage: {
      width: '100%',
      height: '200px',
      objectFit: 'cover'
    },
    courseContent: {
      padding: '20px'
    },
    courseTitle: {
      fontSize: '20px',
      fontWeight: 'bold',
      color: '#2563eb',
      marginBottom: '16px',
      lineHeight: '1.3'
    },
    courseDetail: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: '8px',
      fontSize: '14px'
    },
    detailLabel: {
      color: '#f97316',
      fontWeight: '500'
    },
    detailValue: {
      color: '#6b7280'
    },
    checkButton: {
      width: '100%',
      backgroundColor: '#1e40af',
      color: 'white',
      border: 'none',
      padding: '12px 24px',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '500',
      cursor: 'pointer',
      marginTop: '16px',
      transition: 'background-color 0.3s'
    }
  };

  const courses = [
    {
      id: 1,
      title: "Taxation and GST Management",
      image: "path/to/taxation-gst-course.jpg",
      duration: 60,
      provider: "GlobalOne Services",
      slots: 200
    },
    {
      id: 2,
      title: "Tally ERP 9 Complete Course",
      image: "path/to/tally-course.jpg",
      duration: 45,
      provider: "GlobalOne Services",
      slots: 250
    },
    {
      id: 3,
      title: "Financial Accounting & Auditing",
      image: "path/to/financial-accounting-course.jpg",
      duration: 90,
      provider: "GlobalOne Services",
      slots: 150
    },
    {
      id: 4,
      title: "Investment Banking Fundamentals",
      image: "path/to/investment-banking-course.jpg",
      duration: 75,
      provider: "GlobalOne Services",
      slots: 100
    },
    {
      id: 5,
      title: "Corporate Finance Management",
      image: "path/to/corporate-finance-course.jpg",
      duration: 80,
      provider: "GlobalOne Services",
      slots: 120
    },
    {
      id: 6,
      title: "Risk Management & Compliance",
      image: "path/to/risk-management-course.jpg",
      duration: 70,
      provider: "GlobalOne Services",
      slots: 180
    }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Finance Courses</h1>
        <p style={styles.subtitle}>Master financial concepts and grow your finance career</p>
      </div>

      <div style={styles.coursesGrid}>
        {courses.map((course) => (
          <div 
            key={course.id} 
            style={styles.courseCard}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = 'translateY(-4px)';
              e.currentTarget.style.boxShadow = '0 8px 25px rgba(0, 0, 0, 0.15)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
            }}
          >
            <img 
              src={course.image} 
              alt={course.title} 
              style={styles.courseImage}
            />
            <div style={styles.courseContent}>
              <h3 style={styles.courseTitle}>{course.title}</h3>
              
              <div style={styles.courseDetail}>
                <span style={styles.detailLabel}>Duration(Days) :</span>
                <span style={styles.detailValue}>{course.duration}</span>
              </div>
              
              <div style={styles.courseDetail}>
                <span style={styles.detailLabel}>Provider Name :</span>
                <span style={styles.detailValue}>{course.provider}</span>
              </div>
              
              <div style={styles.courseDetail}>
                <span style={styles.detailLabel}>Number Of Slots :</span>
                <span style={styles.detailValue}>{course.slots}</span>
              </div>

              <button 
                style={styles.checkButton}
                onMouseOver={(e) => e.target.style.backgroundColor = '#1e3a8a'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#1e40af'}
                onClick={() => {
                  console.log(`Selected course: ${course.title}`);
                }}
              >
                Check Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FinanceCourses;