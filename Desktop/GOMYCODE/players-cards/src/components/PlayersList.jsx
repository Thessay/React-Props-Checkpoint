// src/components/PlayersList.js
import React from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

import Player from "./Player";
import players from "../players";

const PlayersList = () => {
  const pageStyle = {
    minHeight: "100vh",
    padding: "40px 0",
    background:
      "radial-gradient(circle at 10% 10%, rgba(0,200,255,0.20), transparent 35%)," +
      "radial-gradient(circle at 90% 15%, rgba(255,0,120,0.18), transparent 40%)," +
      "linear-gradient(135deg, #0b1020 0%, #121a33 45%, #0b1020 100%)",
  };

  const heroStyle = {
    borderRadius: 22,
    padding: "28px",
    color: "white",
    background:
      "linear-gradient(135deg, rgba(255,255,255,0.12), rgba(255,255,255,0.06))",
    backdropFilter: "blur(10px)",
    border: "1px solid rgba(255,255,255,0.16)",
    boxShadow: "0 18px 45px rgba(0,0,0,0.35)",
  };

  const chipStyle = {
    display: "inline-flex",
    alignItems: "center",
    gap: 8,
    padding: "8px 12px",
    borderRadius: 999,
    background: "rgba(255,255,255,0.10)",
    border: "1px solid rgba(255,255,255,0.14)",
    fontSize: 13,
  };

  const countStyle = {
    fontWeight: 800,
    fontSize: 44,
    lineHeight: 1,
    margin: 0,
  };

  return (
    <div style={pageStyle}>
      <Container>
        {/* HERO */}
        <div style={heroStyle} className="mb-4">
          <Row className="align-items-center g-3">
            <Col md={8}>
              <p style={{ opacity: 0.9, marginBottom: 8 }}>⚡ Player Spotlight</p>
              <h1 style={{ fontWeight: 900, marginBottom: 10 }}>
                The Hall of Hype
              </h1>
              <p style={{ opacity: 0.85, marginBottom: 0 }}>
                A curated lineup of stars — tap a card, feel the vibes.
              </p>
              <div className="d-flex flex-wrap gap-2 mt-3">
                <span style={chipStyle}>🏟️ Teams</span>
                <span style={chipStyle}>🌍 Nationalities</span>
                <span style={chipStyle}>🎽 Jerseys</span>
                <span style={chipStyle}>🔥 Fan energy</span>
              </div>
            </Col>

            <Col md={4} className="text-md-end">
              <p style={{ opacity: 0.85, marginBottom: 6 }}>Total Players</p>
              <p style={countStyle}>{players.length}</p>
            </Col>
          </Row>
        </div>

        {/* GRID */}
        <Row className="g-4">
          {players.map((player, index) => (
            <Col key={`${player.name}-${index}`} xs={12} sm={6} md={4} lg={3}>
              <Player {...player} />
            </Col>
          ))}
        </Row>

        {/* FOOTER */}
        <div
          className="text-center mt-5"
          style={{ color: "rgba(255,255,255,0.65)", fontSize: 13 }}
        >
          Built with React + React-Bootstrap by Theresa Efiokwu✨
        </div>
      </Container>
    </div>
  );
};

export default PlayersList;
