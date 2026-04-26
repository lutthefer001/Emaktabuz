import React from 'react';
import './GradeBadge.css';

export const GradeBadge = ({ grade, max = 10 }) => {
    let colorClass = 'grade-empty';

    if (grade !== null && grade !== undefined && grade !== '') {
        const numericGrade = Number(grade);
        if (!isNaN(numericGrade)) {
            const percentage = (numericGrade / max) * 100;

            if (percentage >= 86) {
                colorClass = 'grade-excellent'; // Blue
            } else if (percentage >= 60) {
                colorClass = 'grade-good'; // Yellow
            } else if (percentage > 0) {
                colorClass = 'grade-poor'; // Red
            }
        }
    }

    return (
        <div className={`grade-badge ${colorClass} ${max > 10 ? 'grade-badge-wide' : ''}`}>
            {grade ? grade : '-'}
        </div>
    );
};
