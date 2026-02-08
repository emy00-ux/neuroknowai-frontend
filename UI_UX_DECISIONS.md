cat > UI_UX_DECISIONS.md << 'EOF'
# UI / UX Decisions – NeuroKnowAI Frontend Demo

## Privacy-First Design

In this project I treated privacy as a visible and active part of the interface, not something hidden in advanced settings. Since the platform deals with sensitive documents, I wanted the privacy controls to be directly accessible in the viewer.

Instead of a buried configuration panel, I added clear privacy modes (Full, Redacted, Summary) directly above the document view. This makes it obvious for the user which visibility level is currently active.

The redacted and summary modes only affect rendering, not the original content. This avoids data loss and makes switching modes safe and reversible. I also chose to store the selected privacy mode in localStorage so that the interface keeps the same protection level after refresh.

My intention was to make privacy a default behavior, not an afterthought.

---

## Progressive Disclosure

Not every user needs every control at the same time. To avoid overwhelming the interface, I tried to keep the main workflow simple: upload → view → adjust privacy → explore entities.

More advanced information is revealed progressively. For example, analytics are separated into dashboard tabs instead of one large dense screen. Entity details appear only when the user clicks on a highlighted element instead of being permanently visible.

This keeps the primary interface clean while still allowing deeper exploration when needed. The goal was to reduce cognitive load without removing useful features.

---

## Error Recovery

In document processing flows, errors are inevitable, so the UI should make recovery easy and not stressful.

I designed the upload flow so that validation errors are shown immediately (file type, size, count). During processing, progress and status are visible so users understand what is happening.

When failures occur, retry is limited and controlled instead of silently looping. Error messages are short and direct. The idea is that users should know what failed and what action they can take next, instead of restarting everything blindly.

I also added visual feedback like progress bars and toast messages so that system responses are always visible.

EOF
