import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import SettingsForm from "./SettingsForm.jsx";

async function fillValidForm(user) {
  await user.type(screen.getByLabelText("Full name"), "Ada Lovelace");
  await user.type(screen.getByLabelText("Email"), "ada@example.com");
  await user.type(screen.getByLabelText("Password"), "correct horse");
}

describe("SettingsForm", () => {
  it("blocks empty submit and reports all required errors", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<SettingsForm onSubmit={onSubmit} />);
    fireEvent.submit(
      screen.getByRole("button", { name: "Save settings" }).closest("form"),
    );
    expect(onSubmit).not.toHaveBeenCalled();
    expect(
      screen.getByText("Full name must be at least 2 characters."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Enter a valid email address."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Password must be at least 8 characters."),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Full name")).toHaveAttribute(
      "aria-invalid",
      "true",
    );
  });

  it("blocks whitespace-only name, bad email, and short password", async () => {
    const user = userEvent.setup();
    const onSubmit = vi.fn();
    render(<SettingsForm onSubmit={onSubmit} />);
    await user.type(screen.getByLabelText("Full name"), "  ");
    await user.type(screen.getByLabelText("Email"), "bad");
    await user.type(screen.getByLabelText("Password"), "123");
    await user.click(screen.getByRole("button", { name: "Save settings" }));
    expect(onSubmit).not.toHaveBeenCalled();
    expect(
      screen.getByText("Full name must be at least 2 characters."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Enter a valid email address."),
    ).toBeInTheDocument();
    expect(
      screen.getByText("Password must be at least 8 characters."),
    ).toBeInTheDocument();
    expect(screen.getByLabelText("Email")).toHaveAttribute(
      "aria-describedby",
      "email-error",
    );
  });

  it("validates on blur and enables submit when valid", async () => {
    const user = userEvent.setup();
    render(<SettingsForm onSubmit={vi.fn()} />);
    const name = screen.getByLabelText("Full name");
    const submit = screen.getByRole("button", { name: "Save settings" });
    await user.click(name);
    await user.tab();
    expect(
      screen.getByText("Full name must be at least 2 characters."),
    ).toBeInTheDocument();
    expect(submit).toBeDisabled();
    await fillValidForm(user);
    expect(submit).toBeEnabled();
  });

  it("prevents rapid double-submit while the first submission is pending", async () => {
    const user = userEvent.setup();
    let resolveSubmit;
    const onSubmit = vi.fn(
      () =>
        new Promise((resolve) => {
          resolveSubmit = resolve;
        }),
    );
    render(<SettingsForm onSubmit={onSubmit} />);
    await fillValidForm(user);
    const submit = screen.getByRole("button", { name: "Save settings" });
    await user.click(submit);
    await user.click(submit);
    expect(onSubmit).toHaveBeenCalledTimes(1);
    expect(submit).toBeDisabled();
    resolveSubmit();
    await waitFor(() => expect(submit).toBeEnabled());
  });
});
