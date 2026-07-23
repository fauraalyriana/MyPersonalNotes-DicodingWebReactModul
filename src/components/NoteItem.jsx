import React from 'react';
import { showFormattedDate } from '../utils';
import { ActionButton } from './NotesList';

function NoteItem({ note, onDelete, onArchive, isArchivedList }) {
  return (
    <div
      className="note-item"
      data-testid="note-item"
      data-note-id={note?.id}
    >
      <div className="note-item__content" data-testid="note-item-content">
        {/* TODO [Advanced] sorot kata kunci pencarian dalam judul menggunakan elemen <mark>. */}
        <h3 className="note-item__title" data-testid="note-item-title">
          {note.title}
        </h3>
        <p className="note-item__date" data-testid="note-item-date">
          {showFormattedDate(note.createdAt)}
        </p>
        {/* TODO [Advanced] sorot kata kunci pencarian dalam isi menggunakan elemen <mark>. */}
        <p className="note-item__body" data-testid="note-item-body">
          {note.body}
        </p>
      </div>

      <div className="note-item__action" data-testid="note-item-action">
        <ActionButton
          className="note-item__delete-button"
          onClick={() => onDelete(note.id)}
          data-testId="note-item-delete-button"
        >
          Delete
        </ActionButton>

        <ActionButton
          className="note-item__archive-button"
          onClick={() => onArchive(note.id)}
          dataTestId="note-item-archive-button">
          {isArchivedList ? 'Move' : 'Archive'}
        </ActionButton>
      </div>
    </div>
  );
}

export default NoteItem;
