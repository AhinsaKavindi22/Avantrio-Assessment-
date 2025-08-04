import React from "react";

export const ScoreTimer = ({ score, mismatches, timeLeft }) => {
    <div style={{ textAlign: "center", marginBottom: "1rem" }}>
        <h3> Time Left: {timeLeft}s</h3>
        <h3> Score: {score}s</h3>
        <h3> Mismatches: {mismatches}s</h3>
    </div>

}
