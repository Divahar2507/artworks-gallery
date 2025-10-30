import React, { useState } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import { Paginator } from 'primereact/paginator';
import { useArtworks } from './hooks/useArtworks';
import { CustomRowSelection } from './components/CustomRowSelection';
import { SelectedRows } from './components/types';
import 'primereact/resources/themes/lara-light-indigo/theme.css';
import 'primereact/resources/primereact.min.css';
import 'primeicons/primeicons.css';
import './App.css';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedRows, setSelectedRows] = useState<SelectedRows>({});
  
  const { artworks, totalPages, loading, error } = useArtworks(currentPage);

  const onPageChange = (event: { page: number }) => {
    setCurrentPage(event.page + 1);
  };

  const isRowSelected = (artworkId: number) => {
    return selectedRows[currentPage]?.[artworkId] || false;
  };

  const rowClassName = (data: any) => {
    return isRowSelected(data.id) ? 'row-selected' : '';
  };

  if (error) {
    return (
      <div className="app-container">
        <div className="error-message">
          <h2>Error</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="app-container">
      <h1>Artworks Gallery</h1>
      
      <div className="content">
        <div className="table-section">
          <DataTable 
            value={artworks} 
            loading={loading}
            rowClassName={rowClassName}
            size="small"
            stripedRows
          >
            <Column 
              header="Title" 
              field="title" 
              sortable 
              style={{ minWidth: '200px' }}
            />
            <Column 
              header="Origin" 
              field="place_of_origin" 
              sortable 
              style={{ minWidth: '150px' }}
            />
            <Column 
              header="Artist" 
              field="artist_display" 
              sortable 
              style={{ minWidth: '200px' }}
            />
            <Column 
              header="Inscriptions" 
              field="inscriptions" 
              style={{ minWidth: '200px' }}
            />
            <Column 
              header="Start Date" 
              field="date_start" 
              sortable 
              style={{ width: '120px' }}
            />
            <Column 
              header="End Date" 
              field="date_end" 
              sortable 
              style={{ width: '120px' }}
            />
          </DataTable>

          <Paginator
            first={(currentPage - 1) * 10}
            rows={10}
            totalRecords={totalPages * 10}
            onPageChange={onPageChange}
            template="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport"
            currentPageReportTemplate="Showing {first} to {last} of {totalRecords}"
          />
        </div>

        <div className="selection-panel">
          <CustomRowSelection
            selectedRows={selectedRows}
            currentPage={currentPage}
            artworks={artworks}
            onSelectionChange={setSelectedRows}
          />
        </div>
      </div>
    </div>
  );
};

export default App;