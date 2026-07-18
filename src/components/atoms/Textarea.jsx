export default function Textarea({
    value,
    onChange,
    placeholder = "",
    name,
    rows = 5,
}) {
    return (
        <textarea
            className="form-control"
            name={name}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            rows={rows}
        />
    );
}