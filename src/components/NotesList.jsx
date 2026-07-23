import React from 'react';
import NoteItem from './NoteItem';


function ActionButton({ onClick, children, className, dataTestId}) {
  return (
    <button className={className} onClick={onClick} data-testid={dataTestId}>
      {children}
    </button>
  );
}

function NotesList({ notes, onDelete, onArchive, isArchivedList, dataTestId = 'notes-list' }) {
  const hasNotes = notes.length > 0;

  if (!hasNotes) {
    return (
      <div className="notes-list" data-testid={dataTestId}>
        <p
          className="notes-list__empty-message"
          data-testid={`${dataTestId}-empty`}
        >
          Tidak ada catatan
        </p>
      </div>
    );
  }

  return (
    <div className="notes-list" data-testid={dataTestId}>
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onDelete={onDelete}
          onArchive={onArchive}
          isArchivedList={isArchivedList}
        />
      ))}
      {/* TODO [Advanced] kelompokkan catatan per bulan-tahun dan render tiap grup dalam <section className="notes-group">. */}
    </div>
  );
}

export default NotesList;
export { ActionButton };
