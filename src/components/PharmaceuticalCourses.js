import React from 'react';

const PharmaceuticalCourses = () => {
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
      title: "Medical Billing and Coding",
      image: "path/to/medical-billing-course.jpg",
      duration: 90,
      provider: "GlobalOne Services",
      slots: 150
    },
    {
      id: 2,
      title: "Medical Transcription",
      image: "path/to/medical-transcription-course.jpg",
      duration: 75,
      provider: "GlobalOne Services",
      slots: 120
    },
    {
      id: 3,
      title: "Healthcare Data Management",
      image: "path/to/healthcare-data-course.jpg",
      duration: 60,
      provider: "GlobalOne Services",
      slots: 100
    },
    {
      id: 4,
      title: "Pharmaceutical Quality Assurance",
      image: "path/to/pharma-qa-course.jpg",
      duration: 80,
      provider: "GlobalOne Services",
      slots: 80
    },
    {
      id: 5,
      title: "Clinical Research Coordinator",
      image: "path/to/clinical-research-course.jpg",
      duration: 120,
      provider: "GlobalOne Services",
      slots: 60
    },
    {
      id: 6,
      title: "Medical Device Regulations",
      image: "path/to/medical-device-course.jpg",
      duration: 45,
      provider: "GlobalOne Services",
      slots: 90
    }
  ];

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Pharmaceutical Courses</h1>
        <p style={styles.subtitle}>Advance your career in healthcare and pharmaceutical industry</p>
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

export default PharmaceuticalCourses;