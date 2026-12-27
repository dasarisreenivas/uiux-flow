# accessibility

Choose native semantics or the established accessible component before custom behavior. Exercise the real task without a pointer. Record the control name, role, value and focus destination after change.
 
| Surface | Exercise |
| --- | --- |
| Modal or navigation sheet | Open by keyboard, check initial focus, modal containment, Escape and restoration when the trigger disappears. |
| Menu or combobox | Verify distinct label and value, arrow navigation, selection, suggestion updates and dismissal without selection. |
| Tabs or disclosure | Check tab relationships, selected state, arrow keys for tabs and expanded state for disclosures. |
| Table or chart | Check headers, sorting state, row action names, exact values without hover and non-color series identification. |
| Forms and authentication | Submit invalid data, follow associated suggestions, preserve valid input, allow paste and password managers. Provide alternatives to memory challenges. |
| Toast, progress or timeout | Announce once without stealing focus. Keep consequential errors visible. Test extending time or resuming when applicable. |
| Reorder or swipe | Provide a single-pointer alternative without dragging and a keyboard path. Verify resulting order and focus. |

Test text spacing overrides, forced colors, zoom, RTL and touch when relevant. Identify actual screen reader and browser combinations exercised. Automated results and DOM inspection alone cannot establish full conformance.
Before implementation trace focus through opening, updating, recovery and closing. For WCAG 2.2 AA check 4.5:1 ordinary text, 3:1 large text and essential control boundaries, visible unobscured focus and 24 CSS px minimum targets or documented exceptions. Prefer 44 px touch areas. Verify 320 px reflow, 200% text, keyboard alternatives to drag and nonduplicated announcements. Record actual assistive technology coverage separately.
