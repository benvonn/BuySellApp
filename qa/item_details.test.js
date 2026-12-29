import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import ItemDetails from "./ItemDetails";
import { API_BASE_URL } from "../../config/api";

const mockItem = {
  itemName: "Vintage Camera",
  price: 125,
  description: "Works great, minor scratches.",
  sellerUsername: "photo_lover",
  sellerContact: "seller@example.com",
};

describe("ItemDetails", () => {
  beforeEach(() => {
    global.fetch = jest.fn();
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  test("shows loading state and then renders item details", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockItem,
    });

    render(<ItemDetails itemId="42" onBack={jest.fn()} />);

    // Loading state appears first
    expect(screen.getByTestId("item-details-loading")).toBeInTheDocument();

    // Wait for async fetch to finish and render the item
    expect(await screen.findByText("Vintage Camera")).toBeInTheDocument();
    expect(screen.getByText(/Works great, minor scratches\./)).toBeInTheDocument();
    expect(screen.getByText(/photo_lover/)).toBeInTheDocument();
    expect(screen.queryByTestId("seller-popup")).not.toBeInTheDocument();

    // Verify the right endpoint was called
    expect(global.fetch).toHaveBeenCalledWith(`${API_BASE_URL}/items/42`);
  });

  test("calls onBack when Back button is clicked", async () => {
    const user = userEvent.setup();
    const handleBack = jest.fn();

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockItem,
    });

    render(<ItemDetails itemId="42" onBack={handleBack} />);

    await screen.findByText("Vintage Camera");
    await user.click(screen.getByRole("button", { name: "Back" }));

    expect(handleBack).toHaveBeenCalledTimes(1);
  });

  test("opens and closes the seller popup", async () => {
    const user = userEvent.setup();

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => mockItem,
    });

    render(<ItemDetails itemId="42" onBack={jest.fn()} />);

    await screen.findByText("Vintage Camera");

    await user.click(screen.getByRole("button", { name: "Interested!" }));
    expect(screen.getByTestId("seller-popup")).toBeInTheDocument();
    expect(screen.getByText(/seller@example\.com/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Close" }));
    expect(screen.queryByTestId("seller-popup")).not.toBeInTheDocument();
  });

  test("shows fallback text when seller contact is not provided", async () => {
    const user = userEvent.setup();

    global.fetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ ...mockItem, sellerContact: "" }),
    });

    render(<ItemDetails itemId="42" onBack={jest.fn()} />);

    await screen.findByText("Vintage Camera");
    await user.click(screen.getByRole("button", { name: "Interested!" }));

    expect(screen.getByText(/Not provided/)).toBeInTheDocument();
  });

  test("displays error message when request fails", async () => {
    global.fetch.mockResolvedValueOnce({
      ok: false,
    });

    render(<ItemDetails itemId="42" onBack={jest.fn()} />);

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Error: Failed to load item details.");
  });

  test("displays error message on network error", async () => {
    global.fetch.mockRejectedValueOnce(new Error("Network down"));

    render(<ItemDetails itemId="42" onBack={jest.fn()} />);

    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("Error: Network down");
  });
});