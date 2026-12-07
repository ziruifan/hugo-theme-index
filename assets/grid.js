// Justified rows: every row spans the full width, photos in a row share one height.
// Without this script the grid still works, only with less even rows.
(() => {
  const grid = document.querySelector('.grid');
  const items = [...grid.children].map((el) => ({ el, ar: +el.style.getPropertyValue('--ar') }));
  const phone = matchMedia('(max-width: 599.98px)'); // phones stack covers full width instead
  let width;

  function layout() {
    const w = Math.floor(grid.getBoundingClientRect().width);
    if (w === width) return;
    width = w;
    if (phone.matches) {
      items.forEach(({ el }) => { el.style.flex = ''; el.style.removeProperty('--h'); });
      return;
    }
    const css = getComputedStyle(grid);
    const gap = parseFloat(css.columnGap);
    const target = parseFloat(css.getPropertyValue('--row'));
    const height = (row, sum) => (w - gap * (row.length - 1)) / sum;

    const place = (row, sum, last) => {
      const natural = height(row, sum);
      // A last row that is nearly full is stretched to the edge too; falling a few
      // pixels short looks like a mistake. One that is far from full keeps the usual height.
      const h = last && natural > target * 1.25 ? target : natural;
      let left = w - gap * (row.length - 1);
      row.forEach(({ el, ar }, i) => {
        const fill = h === natural && i === row.length - 1;
        const itemW = fill ? left : Math.floor(ar * h);
        left -= itemW;
        el.style.flex = `0 0 ${itemW}px`;
        el.style.setProperty('--h', `${Math.round(h)}px`);
      });
    };

    let row = [];
    let sum = 0;
    for (const item of items) {
      const next = [...row, item];
      const nextSum = sum + item.ar;
      if (!row.length || height(next, nextSum) >= target) {
        row = next;
        sum = nextSum;
      } else if (target - height(next, nextSum) < Math.abs(height(row, sum) - target)) {
        place(next, nextSum);
        row = [];
        sum = 0;
      } else {
        place(row, sum);
        row = [item];
        sum = item.ar;
      }
    }
    if (row.length) place(row, sum, true);
  }

  layout();
  new ResizeObserver(layout).observe(grid);
})();
