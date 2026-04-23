'use strict';
const { Model } = require('sequelize');

module.exports = (sequelize, DataTypes) => {
  class Lineup extends Model {
    static associate(models) {
    }
  }
  Lineup.init({
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    artistName: {
      type: DataTypes.STRING,
      allowNull: false
    },
    stage: {
      type: DataTypes.STRING,
      allowNull: true
    },
    performanceTime: {
      type: DataTypes.DATE,
      allowNull: true
    },
    imageUrl: {
      type: DataTypes.STRING,
      allowNull: true
    }
  }, {
    sequelize,
    modelName: 'Lineup',
    tableName: 'Lineups',
    underscored: true,
    paranoid: true
  });
  return Lineup;
};
