import { FormEvent, useEffect, useState } from "react";
import type { TodoFormValues } from "../types";

export interface TodoFormProps {
  initialValues?: TodoFormValues;
  submitLabel?: string;
  placeholderTitle?: string;
  placeholderDescription?: string;
  onSubmit: (values: TodoFormValues) => Promise<void> | void;
}

/**
 * Reusable create / edit form. When `initialValues` is omitted it behaves as a
 * "create" form (resets after submit); when provided it behaves as an "edit" form.
 */
export default function TodoForm({
  initialValues,
  submitLabel = "Save",
  placeholderTitle = "Title",
  placeholderDescription = "Description (optional)",
  onSubmit,
}: TodoFormProps) {
  const [values, setValues] = useState<TodoFormValues>(
    initialValues ?? { title: "", description: "" }
  );

  // Keep the form in sync if the caller changes which row is being edited.
  useEffect(() => {
    setValues(initialValues ?? { title: "", description: "" });
  }, [initialValues]);

  const reset = () => setValues(initialValues ?? { title: "", description: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed: TodoFormValues = {
      title: values.title.trim(),
      description: values.description.trim(),
    };
    if (!trimmed.title) {
      window.alert("Title is required.");
      return;
    }
    await onSubmit(trimmed);
    reset();
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <input
        className="todo-form__title"
        value={values.title}
        onChange={e => setValues({ ...values, title: e.target.value })}
        placeholder={placeholderTitle}
        aria-label="Title"
        required
      />
      <textarea
        className="todo-form__description"
        value={values.description}
        onChange={e => setValues({ ...values, description: e.target.value })}
        placeholder={placeholderDescription}
        aria-label="Description"
        rows={3}
      />
      <button type="submit" className="todo-form__submit">
        {submitLabel}
      </button>
    </form>
  );
}
