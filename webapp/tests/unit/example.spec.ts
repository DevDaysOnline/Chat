import { describe, it, expect } from "vitest";
import { shallowMount } from "@vue/test-utils";
import Dummy from "@/components/Dummy.vue";

describe("Dummy.vue", () => {
  it("renders an empty container", () => {
    const wrapper = shallowMount(Dummy);

    expect(wrapper.html()).toBe("<div></div>");
  });
});
