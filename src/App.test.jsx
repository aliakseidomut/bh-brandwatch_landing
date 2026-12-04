import React from "react";
import { afterEach, describe, expect, it, vi } from "vitest";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App.jsx";
import Hero from "./components/Hero.jsx";

afterEach(() => {
  cleanup();
  vi.useRealTimers();
  vi.clearAllMocks();
});
describe("IRISBRAND AI landing", () => {
  it("renders the renamed product and preserves valid section links", () => {
    const { container } = render(<App />);
    expect(
      screen.getByRole("link", { name: "BelHard — на главную" }),
    ).toBeTruthy();
    expect(screen.getAllByRole('heading', {level:1})).toHaveLength(1);
    expect(screen.getByRole('heading', {level:1}).textContent).toBe('IRISBRAND AI');
    expect([...container.querySelectorAll('main section')].map(section=>section.id)).toEqual(['hero','audience','problem','sources','faq','lead','company','related']);
    const ids = [...container.querySelectorAll("[id]")].map((node) => node.id);
    expect(new Set(ids).size).toBe(ids.length);
    container
      .querySelectorAll('a[href^="#"]')
      .forEach((link) =>
        expect(ids).toContain(link.getAttribute("href").slice(1)),
      );
    for (const selector of [
      ".story-nav",
      ".hero-description",
      ".hero .eyebrow",
      ".ambient-hero ellipse",
      ".motion-toggle",
    ])
      expect(container.querySelector(selector)).toBeNull();
    expect(container.textContent).not.toMatch(/Zrokvis|Мненика|brandmonitor/);
    expect(screen.getByRole("list", { name: "Базовый список источников" })).toBeTruthy();
  });
  it("cycles all four hero messages and cleans up its timer", () => {
    vi.useFakeTimers();
    const { container, unmount } = render(<Hero />);
    const active = () =>
      container.querySelector(".hero-slogan.is-active").textContent;
    expect(active()).toContain("что о вас говорят клиенты");
    for (const phrase of [
      "репутацию бренда",
      "узнаваемость бренда",
      "конкурентов",
      "что о вас говорят клиенты",
    ]) {
      act(() => vi.advanceTimersByTime(4200));
      expect(active()).toContain(phrase);
      expect(container.querySelectorAll(".hero-slogan.is-active")).toHaveLength(
        1,
      );
    }
    unmount();
    expect(vi.getTimerCount()).toBe(0);
  });
  it("keeps hero static when reduced motion is requested", () => {
    vi.useFakeTimers();
    window.matchMedia.mockReturnValueOnce({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    });
    const { container } = render(<Hero />);
    act(() => vi.advanceTimersByTime(10000));
    expect(
      container.querySelector(".hero-slogan.is-active").textContent,
    ).toContain("что о вас говорят клиенты");
  });
  it("supports mobile menu opening, link closing and Escape", async () => {
    const user = userEvent.setup();
    render(<App />);
    const button = screen.getByRole("button", { name: "Открыть меню" });
    await user.click(button);
    expect(button.getAttribute("aria-expanded")).toBe("true");
    await user.click(
      within(
        screen.getByRole("navigation", { name: "Навигация по IRISBRAND AI" }),
      ).getByText("Источники"),
    );
    expect(button.getAttribute("aria-expanded")).toBe("false");
    await user.click(button);
    await user.keyboard("{Escape}");
    expect(button.getAttribute("aria-expanded")).toBe("false");
    expect(document.activeElement).toBe(button);
  });
  it("selects the business, validates the demo form and opens privacy details", async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    await user.selectOptions(screen.getByLabelText(/Ваш бизнес/), "Текстиль и товары для дома");
    expect(screen.getByLabelText(/Ваш бизнес/).value).toBe("Текстиль и товары для дома");
    const form = container.querySelector(".demo-form");
    fireEvent.submit(form);
    expect(screen.getByRole("status", { hidden: true }).hidden).toBe(true);
    await user.type(
      screen.getByLabelText(/Рабочий email/),
      "review@example.com",
    );
    await user.click(
      within(form).getByRole("button", { name: "Запросить демонстрацию" }),
    );
    expect(screen.getByRole("status").textContent).toContain(
      "заявка не отправлена",
    );
    await user.click(
      screen.getByRole("button", { name: "Политика конфиденциальности" }),
    );
    expect(container.querySelector("dialog").open).toBe(true);
    await user.click(screen.getByRole("button", { name: "Понятно" }));
    expect(container.querySelector("dialog").open).toBe(false);
  });
});
