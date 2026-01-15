import React from "react";
import Card from "react-bootstrap/Card";
import Badge from "react-bootstrap/Badge";

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  // inline styles (as required)
  const cardStyle = {
    width: "18rem",
    borderRadius: 16,
    overflow: "hidden",
    boxShadow: "0 10px 25px rgba(0,0,0,0.12)",
  };

  const imgStyle = {
    height: 220,
    objectFit: "cover",
  };

  const bodyStyle = {
    background: "linear-gradient(180deg, #ffffff 0%, #f8f9fa 100%)",
  };

  return (
    <Card style={cardStyle} className="h-100">
      <Card.Img variant="top" src={imageUrl} alt={name} style={imgStyle} />
      <Card.Body style={bodyStyle}>
        <Card.Title className="mb-2">{name}</Card.Title>

        <div className="d-flex flex-wrap gap-2 mb-3">
          <Badge bg="dark">Team: {team}</Badge>
          <Badge bg="secondary">Nationality: {nationality}</Badge>
        </div>

        <Card.Text className="mb-1">
          <strong>Jersey Number:</strong> {jerseyNumber}
        </Card.Text>
        <Card.Text className="mb-0">
          <strong>Age:</strong> {age}
        </Card.Text>
      </Card.Body>
    </Card>
  );
};

// default props (as required)
Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/400x300?text=Player+Photo",
};

export default Player;
