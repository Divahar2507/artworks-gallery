import React from 'react';
import { Artwork } from './types';

interface CustomRowSelectionProps {
  selectedRows: { [page: number]: { [id: number]: boolean } };
  currentPage: number;
  artworks: Artwork[];
  onSelectionChange: (selected: { [page: number]: { [id: number]: boolean } }) => void;
}

export const CustomRowSelection: React.FC<CustomRowSelectionProps> = ({
  selectedRows,
  currentPage,
  artworks,
  onSelectionChange,
}) => {
  const currentPageSelections = selectedRows[currentPage] || {};
  
  const allSelected = artworks.length > 0 && 
    artworks.every(artwork => currentPageSelections[artwork.id]);
  
  const someSelected = artworks.some(artwork => currentPageSelections[artwork.id]) && !allSelected;

  const handleSelectAll = (checked: boolean) => {
    const newSelections = { ...selectedRows };
    
    if (checked) {
      newSelections[currentPage] = {};
      artworks.forEach(artwork => {
        newSelections[currentPage][artwork.id] = true;
      });
    } else {
      delete newSelections[currentPage];
    }
    
    onSelectionChange(newSelections);
  };

  const handleSelectRow = (artworkId: number, checked: boolean) => {
    const newSelections = { ...selectedRows };
    
    if (!newSelections[currentPage]) {
      newSelections[currentPage] = {};
    }
    
    if (checked) {
      newSelections[currentPage][artworkId] = true;
    } else {
      delete newSelections[currentPage][artworkId];
      if (Object.keys(newSelections[currentPage]).length === 0) {
        delete newSelections[currentPage];
      }
    }
    
    onSelectionChange(newSelections);
  };

  const getTotalSelectedCount = () => {
    return Object.values(selectedRows).reduce((total, pageSelections) => {
      return total + Object.keys(pageSelections).length;
    }, 0);
  };

  return (
    <div className="custom-row-selection">
      <div className="selection-info">
        <strong>Selected Rows: {getTotalSelectedCount()}</strong>
      </div>
      
      <div className="selection-controls">
        <label className="select-all-checkbox">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={(e) => handleSelectAll(e.target.checked)}
            ref={(input) => {
              if (input) {
                input.indeterminate = someSelected;
              }
            }}
          />
          Select All
        </label>
      </div>

      <div className="selected-items-list">
        <h4>Selected Items on Current Page:</h4>
        {artworks
          .filter(artwork => currentPageSelections[artwork.id])
          .map(artwork => (
            <div key={artwork.id} className="selected-item">
              <input
                type="checkbox"
                checked={true}
                onChange={(e) => handleSelectRow(artwork.id, !e.target.checked)}
              />
              <span>{artwork.title} (ID: {artwork.id})</span>
            </div>
          ))}
        {artworks.filter(artwork => currentPageSelections[artwork.id]).length === 0 && (
          <p>No items selected on this page</p>
        )}
      </div>
    </div>
  );
};