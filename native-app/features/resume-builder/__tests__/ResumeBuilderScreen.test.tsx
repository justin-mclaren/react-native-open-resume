import { render, fireEvent, waitFor } from "@testing-library/react-native";
import { Provider } from "react-redux";
import { configureStore } from "@reduxjs/toolkit";
import resumeReducer from "../../../src/app/lib/redux/resumeSlice";
import settingsReducer from "../../../src/app/lib/redux/settingsSlice";
import { ResumeBuilderScreen } from "../ResumeBuilderScreen";
import { requestPdf } from "../../../lib/pdf-service";

jest.mock("../../../lib/pdf-service", () => ({
  requestPdf: jest.fn().mockResolvedValue(new Uint8Array(12)),
}));

const renderWithStore = () => {
  const store = configureStore({
    reducer: {
      resume: resumeReducer,
      settings: settingsReducer,
    },
  });

  return render(
    <Provider store={store}>
      <ResumeBuilderScreen />
    </Provider>
  );
};

it("renders profile inputs and preview text", () => {
  const { getByText, getByPlaceholderText } = renderWithStore();

  expect(getByText("Resume builder")).toBeTruthy();
  expect(getByPlaceholderText("Ada Lovelace")).toBeTruthy();
  expect(getByText("Preview")).toBeTruthy();
  expect(getByText("Your name")).toBeTruthy();
});

it("updates preview when profile name changes", () => {
  const { getByPlaceholderText, getByText } = renderWithStore();

  fireEvent.changeText(getByPlaceholderText("Ada Lovelace"), "Grace Hopper");

  expect(getByText("Grace Hopper")).toBeTruthy();
});

it("shows PDF status after generation", async () => {
  const { getByText } = renderWithStore();

  fireEvent.press(getByText("Generate PDF"));

  await waitFor(() => expect(requestPdf).toHaveBeenCalled());
  expect(getByText(/Received PDF/)).toBeTruthy();
});
