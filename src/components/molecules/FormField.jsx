import { Input, Textarea } from "../atoms";

export default function FormField({
    label,
    name,
    value,
    onChange,
    error,
    placeholder,
    type = "text",
    as = "input",
}) {
    return (
        <div className="mb-3">
            <label
                htmlFor={name}
                className="form-label fw-semibold"
            >
                {label}
            </label>

            {as === "textarea" ? (
                <Textarea
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                />
            ) : (
                <Input
                    name={name}
                    type={type}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                />
            )}

            {error && (
                <div className="text-danger small mt-1">
                    {error}
                </div>
            )}
        </div>
    );
}