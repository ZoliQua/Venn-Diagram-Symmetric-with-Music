"""Edwards-type Venn diagrams for any number of sets, drawn from a formula.

A. W. F. Edwards draws the first sets as great circles of a sphere and every
further set as a cogwheel with twice as many teeth as the one before. Here the
picture is projected to the plane:

- set 1 and set 2 are half planes at right angles, closed by a rounded frame
- set 3 is a circle of radius R
- set k (k > 3) is r(t) = R + K * q^(k-4) * cos(2^(k-3) t)

The formula is this project's own rendering. That the result really is a simple
Venn diagram is not assumed; ``venn7.verify`` checks it from the geometry.
"""

import numpy as np
import shapely.geometry

SAMPLES = 4096

FINE = {
    9: {"circle": 26.0, "tooth": 23.0, "shrink": 0.61, "samples": 8192},
    10: {"circle": 26.8, "tooth": 22.2, "shrink": 0.59, "samples": 16384},
}


def _frame(x0, y0, x1, y1, radius=2.0):
    box = shapely.geometry.box(x0 + radius, y0 + radius, x1 - radius, y1 - radius)
    return box.buffer(radius, quad_segs=8)


def edwards_curves(n, circle=28.0, tooth=19.0, shrink=0.62, samples=SAMPLES):
    """Return n polygons of the construction (3 <= n).

    With the default proportions ten sets do not give a Venn diagram. ``FINE`` has
    values for nine and ten sets, found by a search for a large smallest region.
    """
    if n < 3:
        raise ValueError("The construction starts at three sets")
    angles = np.linspace(0, 2 * np.pi, samples, endpoint=False)

    def polar(radius):
        return shapely.geometry.Polygon(
            np.column_stack([radius * np.cos(angles), radius * np.sin(angles)])
        )

    # The two frames cross at the lower right corner instead of overlapping,
    # because a Venn diagram may not have curves that share a stretch of border.
    curves = [
        _frame(0.0, -46.0, 50.0, 46.0),
        _frame(-50.0, 0.0, 46.0, 50.0),
        polar(np.full_like(angles, circle)),
    ]
    for k in range(4, n + 1):
        size = tooth * shrink ** (k - 4)
        curves.append(polar(circle + size * np.cos(2 ** (k - 3) * angles)))
    return curves
