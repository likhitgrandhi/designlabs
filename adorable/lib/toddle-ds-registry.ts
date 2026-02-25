/**
 * Toddle Design System component registry.
 * Used to generate system prompt constraints for the designer mode LLM.
 */

export type DSComponent = {
  name: string;
  importName: string;
  category: string;
  description: string;
  props: string;
  example: string;
};

export const TODDLE_DS_COMPONENTS: DSComponent[] = [
  // ── Layout & Containers ──
  {
    name: "Modal",
    importName: "ModalV2",
    category: "Layout",
    description:
      "Full-screen overlay modal with ModalHeaderV2, ModalBodyV2, and ModalFooterV2 sub-components. Import all four: ModalV2, ModalHeaderV2, ModalBodyV2, ModalFooterV2.",
    props:
      "isOpen, onClose, shouldCloseOnOverlayClick, shouldCloseOnEsc, children",
    example: `import { ModalV2, ModalHeaderV2, ModalBodyV2, ModalFooterV2 } from "@toddle-edu/ds-web";

<ModalV2 isOpen={open} onClose={() => setOpen(false)}>
  <ModalHeaderV2 title="Title" onClose={() => setOpen(false)} />
  <ModalBodyV2>Content here</ModalBodyV2>
  <ModalFooterV2>
    <ButtonV2 onClick={() => setOpen(false)}>Close</ButtonV2>
  </ModalFooterV2>
</ModalV2>`,
  },
  {
    name: "ModalHeader",
    importName: "ModalHeaderV2",
    category: "Layout",
    description:
      "Header for ModalV2. Must be used inside ModalV2.",
    props:
      "title, caption, subtitle, isClosable, hasSeparator, actionElement, prefix, children, style",
    example: `<ModalHeaderV2 title="My Title" isClosable onClose={() => setOpen(false)} />`,
  },
  {
    name: "ModalBody",
    importName: "ModalBodyV2",
    category: "Layout",
    description:
      "Body content area for ModalV2. Must be used inside ModalV2.",
    props: "isScrollable, style, children",
    example: `<ModalBodyV2>Form content here</ModalBodyV2>`,
  },
  {
    name: "ModalFooter",
    importName: "ModalFooterV2",
    category: "Layout",
    description:
      "Footer for ModalV2. Must be used inside ModalV2.",
    props: "hasSeparator, style, children",
    example: `<ModalFooterV2>
  <ButtonV2 variant="neutral" type="outlined" onClick={() => setOpen(false)}>Cancel</ButtonV2>
  <ButtonV2 variant="primary" type="fill" onClick={handleSave}>Save</ButtonV2>
</ModalFooterV2>`,
  },
  {
    name: "Dialog",
    importName: "DialogV2",
    category: "Layout",
    description:
      'Confirmation or delete dialog with built-in buttons. Variants: "delete-dialog", "confirm-dialog".',
    props:
      "isOpen, onClose, variant, title, subtitle, message, buttonOneText, buttonTwoText, onButtonOneClick, onButtonTwoClick, isClosable",
    example: `<DialogV2
  isOpen={open}
  onClose={() => setOpen(false)}
  variant="confirm-dialog"
  title="Confirm action"
  message="Are you sure you want to proceed?"
  buttonOneText="Cancel"
  buttonTwoText="Confirm"
  onButtonOneClick={() => setOpen(false)}
  onButtonTwoClick={handleConfirm}
/>`,
  },
  // Popover omitted — depends on @toddle-edu/react-tiny-popover (not available)
  {
    name: "Divider",
    importName: "Divider",
    category: "Layout",
    description: "Horizontal or vertical divider line.",
    props: "orientation, style",
    example: `<Divider />`,
  },

  // ── Buttons ──
  {
    name: "Button",
    importName: "ButtonV2",
    category: "Buttons",
    description:
      'Button component with two separate appearance props. `variant`: "primary" | "neutral" | "progressive" | "destructive" | "toddle-buddy". `type`: "fill" | "outlined" | "plain" | "inline". Sizes: "x-small"|"small"|"medium"|"large". NEVER use variant="outline", variant="secondary", variant="ghost" — they do not exist.',
    props:
      "size, variant, type, icon, rightIcon, isFullWidth, isActivated, disabled, children, onClick",
    example: `// Primary CTA
<ButtonV2 variant="primary" type="fill" size="medium" onClick={handleSave}>
  Save
</ButtonV2>

// Secondary action
<ButtonV2 variant="neutral" type="outlined" size="medium" onClick={handleCancel}>
  Cancel
</ButtonV2>

// Destructive
<ButtonV2 variant="destructive" type="fill" size="medium" onClick={handleDelete}>
  Delete
</ButtonV2>`,
  },
  {
    name: "IconButton",
    importName: "IconButtonV2",
    category: "Buttons",
    description: 'Icon-only button. `variant`: "primary"|"neutral"|"progressive"|"destructive". `type`: "fill"|"outlined"|"plain". Sizes: "x-small"|"small"|"medium"|"large".',
    props:
      "size, variant, type, icon, isActivated, disabled, onClick, badgeProps",
    example: `<IconButtonV2
  icon={<EditOutlined size="x-small" />}
  variant="neutral"
  type="outlined"
  size="medium"
  onClick={handleEdit}
/>`,
  },
  {
    name: "ButtonDisclosure",
    importName: "ButtonDisclosureV2",
    category: "Buttons",
    description: "Button with a built-in disclosure arrow for dropdowns. Same API as ButtonV2.",
    props: "Same as ButtonV2 (variant, type, size, etc.)",
    example: `<ButtonDisclosureV2 variant="neutral" type="outlined" size="medium">
  Options
</ButtonDisclosureV2>`,
  },
  {
    name: "IconDisclosure",
    importName: "IconDisclosureV2",
    category: "Buttons",
    description: "Icon button with a disclosure arrow. Same API as IconButtonV2.",
    props: "size, variant, type, icon, isActivated, disabled, onClick",
    example: `<IconDisclosureV2 icon={<SettingsOutlined size="x-small" />} variant="neutral" type="outlined" />`,
  },

  // ── Form Inputs ──
  {
    name: "TextInput",
    importName: "TextInputV2",
    category: "Form",
    description:
      'Text input field with label, icons, error state. Variants: "plain"|"outlined". Types: "text"|"password"|"number".',
    props:
      "size, variant, label, labelSuffix, type, leadingIcon, trailingIcon, error, subText, disabled, placeholder, value, onChange",
    example: `<TextInputV2
  label="Email"
  placeholder="you@example.com"
  variant="outlined"
  size="medium"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>`,
  },
  {
    name: "TextAreaInput",
    importName: "TextAreaInputV2",
    category: "Form",
    description: "Multi-line text area input with label and error state.",
    props:
      "label, placeholder, value, onChange, error, subText, disabled, rows",
    example: `<TextAreaInputV2
  label="Description"
  placeholder="Enter description..."
  value={desc}
  onChange={(e) => setDesc(e.target.value)}
/>`,
  },
  {
    name: "SearchInput",
    importName: "SearchInput",
    category: "Form",
    description: "Search input with debounce and optional chip filter.",
    props:
      "size, value, onChange, placeholder, autoFocus, chip, disabled, focusSearchBySlash",
    example: `<SearchInput
  size="medium"
  placeholder="Search..."
  value={query}
  onChange={setQuery}
/>`,
  },
  {
    name: "Checkbox",
    importName: "CheckboxV2",
    category: "Form",
    description:
      'Checkbox with label. Sizes: "small"|"medium"|"large". Variants: "default"|"subtle".',
    props:
      "isChecked, onChange, disabled, size, isIndeterminate, children (label), variant",
    example: `<CheckboxV2
  isChecked={checked}
  onChange={() => setChecked(!checked)}
  size="medium"
>
  Accept terms
</CheckboxV2>`,
  },
  {
    name: "RadioButton",
    importName: "RadioButtonV2",
    category: "Form",
    description: "Radio button for single-select groups.",
    props: "isChecked, onChange, disabled, size, children (label), name, value",
    example: `<RadioButtonV2
  isChecked={selected === "a"}
  onChange={() => setSelected("a")}
  name="option"
  value="a"
>
  Option A
</RadioButtonV2>`,
  },
  {
    name: "ToggleSwitch",
    importName: "ToggleSwitchV2",
    category: "Form",
    description: 'Toggle switch. Sizes: "medium"|"large".',
    props: "checked, onChange, disabled, size",
    example: `<ToggleSwitchV2
  checked={enabled}
  onChange={() => setEnabled(!enabled)}
  size="medium"
/>`,
  },
  {
    name: "SelectDropdown",
    importName: "SelectDropdownV2",
    category: "Form",
    description: `Dropdown select built on react-select. Options shape: \`{ label: string, value: string, subtitle?: string, icon?: ReactElement, isDisabled?: boolean }\`. For grouped options wrap in \`{ label: string, options: OptionInterface[] }\`. \`value\` is the full option object (or array for multi), not just the string value. \`onChange\` receives the selected option object. Use \`isMulti\` for multi-select. \`variant\`: "outlined"|"plain". Label/error like TextInputV2.`,
    props: "options (OptionInterface[]), value (OptionInterface|OptionInterface[]|null), onChange, placeholder, isMulti, isSearchable, isDisabled, label, error, subText, size ('small'|'medium'|'large'), variant ('outlined'|'plain'), isCreatable, noOptionsText",
    example: `// Single select
const [selected, setSelected] = useState<{label: string; value: string} | null>(null);

<SelectDropdownV2
  label="Status"
  options={[
    { label: "Active", value: "active" },
    { label: "Archived", value: "archived" },
    { label: "Draft", value: "draft", isDisabled: true },
  ]}
  value={selected}
  onChange={(opt) => setSelected(opt as {label: string; value: string})}
  placeholder="Select status..."
  variant={SelectDropdownVariant.OUTLINED}
  size="medium"
/>`,
  },
  // DatePickerV2, TimePickerV2 omitted — depend on antd v4 (not available)
  {
    name: "ColorPicker",
    importName: "ColorPickerV2",
    category: "Form",
    description: "Color selection picker.",
    props: "value, onChange, colors",
    example: `<ColorPickerV2 value={color} onChange={setColor} />`,
  },
  {
    name: "Upload",
    importName: "UploadV2",
    category: "Form",
    description: "File upload area with drag-and-drop support.",
    props: "onFileSelect, accept, multiple, disabled, children",
    example: `<UploadV2 onFileSelect={handleFiles} accept="image/*">
  Drop files here
</UploadV2>`,
  },

  // ── Display ──
  {
    name: "Alert",
    importName: "AlertV2",
    category: "Display",
    description:
      'Alert banner for info, error, warning, or success messages. Variants: "inline"|"toast"|"banner".',
    props:
      "type, variant, title, message, isClosable, onClose, showIcon, actionElement",
    example: `<AlertV2
  type="success"
  variant="inline"
  title="Saved!"
  message="Your changes have been saved."
  isClosable
  onClose={handleClose}
/>`,
  },
  {
    name: "Badge",
    importName: "BadgeV2",
    category: "Display",
    description:
      "Numeric, icon, or dot badge for notifications and status indicators.",
    props: "value, variant, size, type, icon",
    example: `<BadgeV2 value={5} variant="filled" size="small" />`,
  },
  {
    name: "Avatar",
    importName: "AvatarV2",
    category: "Display",
    description:
      'User avatar with initials or image. Shapes: "circle"|"square". 10 color options.',
    props:
      'size ("xxx-small" to "x-large"), shape, color, name, src, icon, iconType',
    example: `<AvatarV2 name="John Doe" size="medium" shape="circle" color="blue" />`,
  },
  {
    name: "Tag",
    importName: "TagV2",
    category: "Display",
    description:
      'Colored tag/label. Types: "filled"|"outlined". 10 color options.',
    props:
      "size, color, type, children, prefix, onClose, onClick, isDisabled, isSelected",
    example: `<TagV2 color="teal" type="filled" size="medium">
  Active
</TagV2>`,
  },
  {
    name: "Chip",
    importName: "Chip",
    category: "Display",
    description: 'Small chip/pill element. Sizes: "xx-small"|"x-small"|"small".',
    props: "children, icon, disabled, isClosable, size, onClose",
    example: `<Chip size="small" isClosable onClose={handleRemove}>
  Filter: Active
</Chip>`,
  },
  {
    name: "Tooltip",
    importName: "TooltipV2",
    category: "Display",
    description: "Tooltip that appears on hover.",
    props: "tooltip (content), placement, children (trigger), showArrow",
    example: `<TooltipV2 tooltip="More info" placement="top">
  <span>Hover me</span>
</TooltipV2>`,
  },
  {
    name: "Label",
    importName: "Label",
    category: "Display",
    description: "Form label with optional subtext and suffix.",
    props: 'label, subText, suffix, prefix, titleSuffix, size, htmlFor',
    example: `<Label label="Name" subText="Required" size="medium" htmlFor="name-input" />`,
  },
  {
    name: "EmptyState",
    importName: "EmptyStateV2",
    category: "Display",
    description: "Empty state placeholder with illustration and action button.",
    props: "title, message, illustration, actionElement",
    example: `<EmptyStateV2
  title="No items yet"
  message="Create your first item to get started."
  actionElement={<ButtonV2 variant="primary">Create</ButtonV2>}
/>`,
  },
  {
    name: "SkeletonLoader",
    importName: "SkeletonLoader",
    category: "Display",
    description: "Loading skeleton placeholder shapes.",
    props: "variant, width, height, borderRadius",
    example: `<SkeletonLoader variant="rectangular" width={200} height={20} />`,
  },
  {
    name: "ToddleLoader",
    importName: "ToddleLoader",
    category: "Display",
    description: "Toddle-branded loading spinner.",
    props: "size",
    example: `<ToddleLoader size="medium" />`,
  },
  {
    name: "ProgressIndicator",
    importName: "ProgressIndicator",
    category: "Display",
    description:
      'Progress bar or circle. Variants: "progress-bar"|"progress-circle"|"preview-loader".',
    props:
      "variant, progress (0-100), size, status, displayText, totalSteps, segmentedProgress",
    example: `<ProgressIndicator variant="progress-bar" progress={75} />`,
  },
  {
    name: "MatchingText",
    importName: "MatchingText",
    category: "Display",
    description: "Highlights matching text in search results.",
    props: "text, matchText",
    example: `<MatchingText text="Hello World" matchText="World" />`,
  },
  {
    name: "Acronym",
    importName: "Acronym",
    category: "Display",
    description: "Generates and displays an acronym from text.",
    props: "text, size, color",
    example: `<Acronym text="John Doe" size="medium" color="blue" />`,
  },

  // ── Navigation ──
  {
    name: "Tabs",
    importName: "TabsV2",
    category: "Navigation",
    description:
      'Tab navigation. Types: "fixed"|"flexible". Variants: "inline"|"container".',
    props:
      "options (array of {value, label, disabled, prefix, suffix}), value, onChange, type, variant, hasSeparator, size",
    example: `<TabsV2
  options={[
    { value: "tab1", label: "Overview" },
    { value: "tab2", label: "Details" },
  ]}
  value={activeTab}
  onChange={setActiveTab}
  variant="inline"
/>`,
  },
  {
    name: "SideNavigation",
    importName: "SideNavigationV2",
    category: "Navigation",
    description: `Vertical sidebar navigation. Each item is a \`SideNavigationOptionInterface\` with \`key\` (required), \`title\`, \`prefix\` (icon), \`suffix\`, \`listType\` ("plain"|"accordion"|"slider-header"), \`tier\` (1|2|3), \`parent\` (key of parent), \`children\` (array of child keys), \`isDivider\`, \`isDisabled\`, \`isExpanded\`. Use \`tier\` + \`parent\`/\`children\` for nested sections. Pass \`isCollapsible\` to allow collapsing. Pass \`header\` object for a search header. Use \`footerOptions\` for footer items.`,
    props: "options (SideNavigationOptionInterface[]), selectedOptionKey, onClick(key), isCollapsible, isResizable, theme ('subtle'|'light'), title, header, footerOptions, bottomElement, showSuffixOnHover, padding",
    example: `<SideNavigationV2
  title="Workspace"
  isCollapsible
  theme="subtle"
  selectedOptionKey={activeKey}
  onClick={(key) => setActiveKey(key)}
  options={[
    {
      key: "section-main",
      title: "Main",
      listType: "accordion",
      tier: 1,
      children: ["dashboard", "projects"],
      isExpanded: true,
    },
    {
      key: "dashboard",
      title: "Dashboard",
      tier: 2,
      parent: "section-main",
      prefix: <HomeOutlined size="x-small" />,
    },
    {
      key: "projects",
      title: "Projects",
      tier: 2,
      parent: "section-main",
      prefix: <FolderOutlined size="x-small" />,
    },
    { key: "divider-1", isDivider: true },
    {
      key: "settings",
      title: "Settings",
      tier: 1,
      prefix: <SettingsOutlined size="x-small" />,
    },
  ]}
/>`,
  },
  {
    name: "SegmentControl",
    importName: "SegmentControlV2",
    category: "Navigation",
    description: "Horizontal segmented control for switching views.",
    props: "options, value, onChange, size",
    example: `<SegmentControlV2
  options={[{ value: "grid", label: "Grid" }, { value: "list", label: "List" }]}
  value={view}
  onChange={setView}
/>`,
  },
  {
    name: "PageHeader",
    importName: "PageHeaderV2",
    category: "Navigation",
    description: `Compound component page header with three slot sub-components accessed via dot notation: \`PageHeaderV2.Left\`, \`PageHeaderV2.Middle\`, \`PageHeaderV2.Right\`. IMPORTANT: This is the exception to the dot-notation rule — PageHeaderV2 REQUIRES dot notation for its sub-components (unlike ModalV2 which uses separate imports). Left slot props: \`title\`, \`subtitle\`, \`titleSuffix\` (ReactElement), \`icon\` (ReactElement), \`onBackClick\` (shows back arrow), \`isCentered\`. Middle and Right slots accept \`children\`.`,
    props: "PageHeaderV2: children. PageHeaderV2.Left: title, subtitle, titleSuffix, icon, onBackClick, isCentered, titleWidth. PageHeaderV2.Middle: children. PageHeaderV2.Right: children.",
    example: `<PageHeaderV2>
  <PageHeaderV2.Left
    title="Dashboard"
    subtitle="Overview of your workspace"
    onBackClick={() => router.back()}
  />
  <PageHeaderV2.Middle>
    <TabsV2
      options={[{ value: "overview", label: "Overview" }, { value: "details", label: "Details" }]}
      value={activeTab}
      onChange={setActiveTab}
      variant="inline"
    />
  </PageHeaderV2.Middle>
  <PageHeaderV2.Right>
    <ButtonV2 variant="primary" type="fill" size="medium" onClick={handleCreate}>
      New Project
    </ButtonV2>
  </PageHeaderV2.Right>
</PageHeaderV2>`,
  },

  // ── Data ──
  {
    name: "Table",
    importName: "TableV2",
    category: "Data",
    description: `Data table. \`headers\` is an array of \`HeaderData\` objects (each with \`key: string\` and optional \`value\` for display label, \`alignment\`, \`sortType\`, \`isSticky\`). \`data\` is an array of \`RowData\` objects (each with \`id: string|number\` and \`rowData: CellData[]\` — one CellData per column in the same order as headers, each CellData has \`key\` matching header key and \`value\` for cell content). Selection: \`rowsSelected\` (array of ids), \`onRowSelection\` callback. Row click: \`onRowClick(id)\`.`,
    props: "headers (HeaderData[]), data (RowData[]), onRowClick(id), rowsSelected, onRowSelection, filterConfig, filterCallback, isHeaderFixed, headerTheme, showBorder, showRowBackgroundOnHover",
    example: `<TableV2
  headers={[
    { key: "name", value: "Name" },
    { key: "status", value: "Status" },
    { key: "date", value: "Date", alignment: "right" },
  ]}
  data={[
    {
      id: "row-1",
      rowData: [
        { key: "name", value: "Project Alpha" },
        { key: "status", value: <TagV2 color="teal" type="filled" size="small">Active</TagV2> },
        { key: "date", value: "2024-01-15" },
      ],
    },
    {
      id: "row-2",
      rowData: [
        { key: "name", value: "Project Beta" },
        { key: "status", value: <TagV2 color="red" type="filled" size="small">Archived</TagV2> },
        { key: "date", value: "2024-02-20" },
      ],
    },
  ]}
  showBorder
  showRowBackgroundOnHover
  onRowClick={(id) => console.log("clicked", id)}
/>`,
  },
  {
    name: "List",
    importName: "List",
    category: "Data",
    description:
      "Interactive list with drag-and-drop, selection (checkbox/radio).",
    props:
      "data (array of ListItemProps), isDraggable, showSelection, selectionType, onClick, onChange",
    example: `<List
  data={[
    { id: "1", value: "Item 1", prefix: <StarOutlined /> },
    { id: "2", value: "Item 2" },
  ]}
  showSelection
  selectionType="checkbox"
  rowsSelected={selected}
  onRowSelection={setSelected}
/>`,
  },
  {
    name: "TextList",
    importName: "TextList",
    category: "Data",
    description: "Ordered or unordered text list with nested items.",
    props: "data, type, label, subText, listMarkers, indentation",
    example: `<TextList
  type="unordered"
  label="Requirements"
  data={[
    { key: "1", value: "First item" },
    { key: "2", value: "Second item", children: ["Sub-item A"] },
  ]}
/>`,
  },
  {
    name: "FilterMenu",
    importName: "FilterMenu",
    category: "Data",
    description:
      "Filter dropdown with search, pin, select-all, and cascading sub-menus.",
    props:
      "children (trigger), options, selectedItemKeys, onChange, isSearchEnabled, isPinEnabled, isResetAllEnabled",
    example: `<FilterMenu
  options={[{ key: "active", label: "Active" }, { key: "archived", label: "Archived" }]}
  selectedItemKeys={filters}
  onChange={setFilters}
  isSearchEnabled
>
  <ButtonV2 variant="neutral" type="outlined">Filters</ButtonV2>
</FilterMenu>`,
  },

  // ── Media ──
  {
    name: "MediaCard",
    importName: "MediaCardV2",
    category: "Media",
    description: "Card for displaying media (images, videos) with metadata.",
    props: "src, title, subtitle, actions, thumbnail, onClick",
    example: `<MediaCardV2
  src="/image.jpg"
  title="Project Photo"
  subtitle="Uploaded today"
/>`,
  },
  {
    name: "CardSelection",
    importName: "CardSelectionV2",
    category: "Media",
    description: "Selectable card for option picking.",
    props: "isSelected, onClick, children, disabled",
    example: `<CardSelectionV2 isSelected={selected} onClick={toggleSelect}>
  <p>Option A</p>
</CardSelectionV2>`,
  },

  // ── Actions ──
  {
    name: "BulkActionToolbar",
    importName: "BulkActionToolbar",
    category: "Actions",
    description:
      "Toolbar that appears when items are selected for bulk operations.",
    props: "selectedCount, actions, onClear",
    example: `<BulkActionToolbar
  selectedCount={3}
  actions={[
    { label: "Delete", onClick: handleBulkDelete },
    { label: "Archive", onClick: handleBulkArchive },
  ]}
  onClear={clearSelection}
/>`,
  },
  // Dropdown, Menu omitted — depend on antd v4 (not available)

  // ── Misc ──
  {
    name: "FormInputError",
    importName: "FormInputError",
    category: "Form",
    description: "Error message display for form fields.",
    props: "error, testId",
    example: `<FormInputError error="This field is required" />`,
  },
  // ChecklistDropdownV2 omitted — depends on antd v4 (not available)
];

/**
 * Icon families available from @toddle-edu/ds-icons.
 */
export const TODDLE_ICON_FAMILIES = [
  {
    name: "Outlined",
    import: '@toddle-edu/ds-icons',
    description: "Standard outlined icons. E.g. HomeOutlined, EditOutlined, DeleteOutlined, SearchOutlined, SettingsOutlined, AddOutlined, CloseOutlined, CheckOutlined, ArrowBackOutlined, ArrowForwardOutlined, StarOutlined, PersonOutlined",
  },
  {
    name: "Filled",
    import: '@toddle-edu/ds-icons',
    description: "Solid filled icons. E.g. HomeFilled, StarFilled, CheckCircleFilled",
  },
  {
    name: "Duotone",
    import: '@toddle-edu/ds-icons',
    description: 'Two-tone icons. Colors: "neutral"|"blue"|"pink"|"teal"|"violet"|"yellow"',
  },
  {
    name: "Colored",
    import: '@toddle-edu/ds-icons',
    description: "Multi-color educational icons.",
  },
];

/**
 * Generate the component catalog text for the system prompt.
 */
export function generateDSCatalog(): string {
  const lines: string[] = [];

  lines.push("## Toddle Design System — Component Catalog\n");
  lines.push(
    "All components are imported from `@toddle-edu/ds-web`. Icons from `@toddle-edu/ds-icons`. Theme tokens from `@toddle-edu/ds-theme`.\n",
  );

  const categories = new Map<string, DSComponent[]>();
  for (const comp of TODDLE_DS_COMPONENTS) {
    const list = categories.get(comp.category) ?? [];
    list.push(comp);
    categories.set(comp.category, list);
  }

  for (const [category, components] of categories) {
    lines.push(`### ${category}\n`);
    for (const comp of components) {
      lines.push(`**${comp.name}** (\`${comp.importName}\`)`);
      lines.push(`${comp.description}`);
      lines.push(`Props: ${comp.props}`);
      lines.push("```tsx");
      lines.push(comp.example);
      lines.push("```\n");
    }
  }

  lines.push("### Icons\n");
  for (const family of TODDLE_ICON_FAMILIES) {
    lines.push(`**${family.name}** — import from \`${family.import}\``);
    lines.push(`${family.description}\n`);
  }

  lines.push(
    "Icon props: `size` (\"small\"|\"x-small\"|\"xx-small\"|\"xxx-small\"|\"xxxx-small\"), `variant` (\"default\"|\"subtle\"|\"on\"|\"success\"|\"warning\"|\"critical\"|\"link\")\n",
  );

  return lines.join("\n");
}
