import React from 'react';
import PropTypes from 'prop-types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const StatCard = ({ 
  label, 
  value, 
  change, 
  icon, 
  color = 'primary', 
  trend, 
  detail,
  progress,
  loading = false 
}) => {
  const getTrendIcon = () => {
    switch (trend) {
      case 'up':
        return <TrendingUp className="h-4 w-4 text-success" />;
      case 'down':
        return <TrendingDown className="h-4 w-4 text-error" />;
      case 'attention':
        return <Minus className="h-4 w-4 text-warning" />;
      default:
        return null;
    }
  };

  const colorClasses = {
    primary: 'bg-primary/10 text-primary border-primary/20',
    success: 'bg-success/10 text-success border-success/20',
    info: 'bg-info/10 text-info border-info/20',
    warning: 'bg-warning/10 text-warning border-warning/20',
    error: 'bg-error/10 text-error border-error/20'
  };

  if (loading) {
    return (
      <div className="stat-card loading">
        <div className="skeleton h-4 w-24 mb-2"></div>
        <div className="skeleton h-8 w-32 mb-3"></div>
        <div className="skeleton h-3 w-40"></div>
      </div>
    );
  }

  return (
    <div className={`stat-card ${colorClasses[color]}`}>
      <div className="stat-header">
        <div className="stat-icon-wrapper">
          {icon}
        </div>
        <span className="stat-label">{label}</span>
      </div>
      
      <div className="stat-body">
        <div className="stat-value">{value}</div>
        
        {(change || trend) && (
          <div className="stat-change">
            {getTrendIcon()}
            <span className={`change-text trend-${trend}`}>
              {change}
            </span>
          </div>
        )}
      </div>

      {detail && (
        <div className="stat-detail">
          {detail}
        </div>
      )}

      {progress !== undefined && (
        <div className="stat-progress">
          <div className="progress-track">
            <div 
              className="progress-bar"
              style={{ width: `${Math.min(progress, 100)}%` }}
            />
          </div>
          <span className="progress-label">{progress}%</span>
        </div>
      )}
    </div>
  );
};

StatCard.propTypes = {
  label: PropTypes.string.isRequired,
  value: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
  change: PropTypes.string,
  icon: PropTypes.node,
  color: PropTypes.oneOf(['primary', 'success', 'info', 'warning', 'error']),
  trend: PropTypes.oneOf(['up', 'down', 'attention', null]),
  detail: PropTypes.string,
  progress: PropTypes.number,
  loading: PropTypes.bool
};

export default StatCard;