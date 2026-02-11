# Collaborator Panel Implementation Guide

## Overview
A collaborator panel should be integrated into the Sidebar system to display active collaborators with their status, allowing users to follow/navigate to specific collaborators.

## Architecture Decisions

### 1. Location
- **Primary:** Right sidebar (existing Sidebar component system)
- **Alternative:** Floating panel or modal
- **Integration:** Add as new sidebar tab alongside existing tabs

### 2. Data Source
- **Source:** `appState.collaborators: Map<SocketId, Collaborator>`
- **Updates:** Real-time via WebSocket (already handled by Collab.tsx)
- **Filtering:** Deduplicate by user id (see UserList.tsx pattern)

### 3. Component Hierarchy
```
CollaboratorPanel (new)
├── CollaboratorList
│   ├── CollaboratorItem (for each collaborator)
│   │   ├── Avatar
│   │   ├── Username
│   │   ├── StatusIndicators
│   │   └── ActionButtons
│   └── EmptyState
└── SearchBar (optional)
```

## Implementation Checklist

### Phase 1: Core Component
- [ ] Create `CollaboratorPanel.tsx` component
- [ ] Create `CollaboratorItem.tsx` sub-component
- [ ] Create `CollaboratorPanel.scss` with styling
- [ ] Implement collaborator list rendering
- [ ] Add status indicators (in-call, speaking, muted)
- [ ] Integrate with existing Avatar component

### Phase 2: Interactions
- [ ] Add click handler to follow collaborator
- [ ] Implement "Go to collaborator" action integration
- [ ] Add hover effects and visual feedback
- [ ] Handle current user highlighting
- [ ] Add tooltip with full username

### Phase 3: Sidebar Integration
- [ ] Register as sidebar tab
- [ ] Add tab trigger/header
- [ ] Handle open/close state
- [ ] Support docked/floating modes
- [ ] Add keyboard navigation

### Phase 4: Polish
- [ ] Empty state messaging
- [ ] Loading states
- [ ] Responsive design (mobile)
- [ ] Dark mode support
- [ ] Accessibility (ARIA labels, keyboard)
- [ ] Tests

## Key Considerations

### Styling
- Use SCSS modules with `@use "../css/variables.module"`
- Leverage existing CSS variables for colors/spacing
- Support light/dark themes via `&.theme--dark`
- Use BEM naming: `.CollaboratorPanel__item`, `.CollaboratorPanel__status`

### Performance
- Memoize components to prevent unnecessary re-renders
- Use shallow equality checks for collaborator data
- Consider virtualization if many collaborators (100+)

### Accessibility
- Add `title` attributes for truncated names
- Use semantic HTML (buttons, lists)
- Support keyboard navigation (arrow keys, Enter)
- Include ARIA labels for status indicators

### Mobile Responsiveness
- Stack vertically on small screens
- Adjust avatar size with CSS variables
- Hide non-essential UI elements
- Touch-friendly click targets (min 44px)

### State Management
- Use existing `appState.collaborators` Map
- Leverage `appState.userToFollow` for follow state
- Use `setAppState()` to update follow state
- Consider Jotai atoms for panel-specific state

## Integration Points

### With Existing Systems
1. **Avatar Component:** Reuse for collaborator display
2. **goToCollaborator Action:** Trigger on click
3. **UserList Component:** Reference for patterns
4. **Sidebar System:** Use for panel container
5. **Follow Mode:** Display when following a collaborator

### With Collaboration System
1. **Collaborator Updates:** Listen to `appState.collaborators` changes
2. **Cursor Following:** Integrate with follow mode
3. **Status Updates:** Display call/speaking status
4. **User Idle State:** Show idle indicator if needed

## Testing Strategy

### Unit Tests
- Component rendering with various collaborator states
- Status indicator display logic
- Deduplication logic
- Empty state handling

### Integration Tests
- Sidebar integration
- Follow action triggering
- State updates
- Responsive behavior

### Manual Testing
- Multiple collaborators (5, 10, 20+)
- Status changes (speaking, muted, in-call)
- Follow/unfollow interactions
- Mobile responsiveness
- Dark mode
- Keyboard navigation

## Performance Targets
- Initial render: < 100ms
- Re-render on collaborator change: < 50ms
- Smooth scrolling with 20+ collaborators
- No memory leaks on unmount

## Browser Support
- Modern browsers (Chrome, Firefox, Safari, Edge)
- Mobile browsers (iOS Safari, Chrome Mobile)
- Accessibility: WCAG 2.1 AA compliance

