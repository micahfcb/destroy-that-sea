"""The dangers of the robot sea and the parts they move. Their middle lies at 0, and the sizes are those of src/sim/cities/robot.ts.
Red light means that a thing hurts. White and cyan light shows the way through."""
import numpy as np

from kit import turned
from props import around

MACHINES = {}


def mirrored(k):
    """The same part for the other side. The game draws copies, and those cannot be mirrored there."""
    for p, n in zip(k.p, k.n):
        p[:, 0] *= -1
        n[:, 0] *= -1
    k.tri = [t[:, ::-1] for t in k.tri]


def machine(make):
    MACHINES[make.__name__] = make
    return make


@machine
def emitter(k):
    """One end of a light bar, 2.6 m high, looking to +x with its face at 0. The eye of the beam is always red."""
    k.box(-.42, 0, 0, .74, 2.9, .84, "mach", edge=.07, back=True, span=(.02, .98), u=.2)
    k.box(-.10, 0, 0, .16, 2.66, .56, "warn", edge=.03, back=True, skip="l")
    k.box(-.45, 1.5, 0, .95, .22, 1.0, "rim", edge=.05, back=True)
    k.box(-.45, -1.5, 0, .95, .22, 1.0, "rim", edge=.05, back=True)
    k.light((.0, -1.2, .16), (.0, -1.2, -.16), (.0, 1.2, -.16), (.0, 1.2, .16), "red")
    k.light((-.70, -1.1, .425), (-.12, -1.1, .425), (-.12, -.98, .425), (-.70, -.98, .425), "red")
    for y in (-.62, 0, .62):
        k.cap((-.44, y, .425), (0, 0, 1), .25, "danger", 14)
    k.pipe([(-.7, 1.45, -.2), (-1.05, 1.2, -.2), (-1.05, -1.2, -.2), (-.7, -1.45, -.2)], .13, 7, "copper")


@machine
def emitterBack(k):
    emitter(k)
    mirrored(k)


@machine
def rotor(k):
    """Four blades, 4.3 m long and .8 m wide, and the hub. The first blade points to +x. Red edges, striped tips."""
    n = 4 if k.far else 7
    for i in range(4):
        turn = turned(z=i * np.pi / 2)
        t = np.linspace(0, 1, n)
        r = .55 + 3.55 * t
        w = .40 - .04 * t
        for s in (1, -1):
            # A ridge runs along the middle of the blade, so both halves catch the light in their own way.
            for up in (1, -1):
                low, high = k.band("panel", .60, .97)
                p = np.stack([np.stack([r, 0 * r, 0 * r + s * .20], -1), np.stack([r, up * w, 0 * r + s * .05], -1)])
                k.grid(p @ turn.T, np.tile(np.array([0, up * .42, s]) @ turn.T, (2, n, 1)), np.stack([np.stack([r / 8 + i * .17, 0 * r + v], -1) for v in ((low + high) / 2, low if up > 0 else high)]))
        # The edges shine red on both sides: the true width can be read in the dark.
        for up in (1, -1):
            q = [np.array([r[0], up * w[0], .07]), np.array([r[-1], up * w[-1], .07]), np.array([r[-1], up * (w[-1] - .09), .115]), np.array([r[0], up * (w[0] - .09), .115])]
            k.at(0, 0, 0, turn).light(*(q if up < 0 else [q[1], q[0], q[3], q[2]]), "red")
            k.pipe([(r[0], up * w[0], 0), (r[-1], up * w[-1], 0)], .055, 5, "rim")
        k.at(0, 0, 0, turn).box(3.98, 0, 0, .62, .80, .30, "warn", edge=.05, back=True)
        k.cap((3.98, 0, .16), (0, 0, 1), .19, "danger", 12)
        k.at()
    for s in (1, -1):
        k.lathe([(.80, 0), (.80, s * .34, "warn"), (.66, s * .50, "rim"), (.60, s * .50, "rim"), (.50, s * .72, "mach", .9, .6), (.0, s * .86, "rim")][:: s], 18, axis="z")
    k.cap((0, 0, .80), (0, .0, 1), .40, "danger", 16)
    k.torus((0, 0, .50), .66, .05, "z", 20, 5, color="red")
    # The motor behind the hub.
    k.lathe([(.0, -2.3), (.34, -2.2, "rim"), (.48, -1.7, "rim"), (.48, -.7, "mach"), (.6, -.5, "rim")], 12, axis="z")


@machine
def door(k):
    """One half of the steel wall: from the window at x = 0 out to 13 m, from under the ground to over the water."""
    X, LOW, HIGH, Z = 13., -7.4, 5.9, .8
    rows = 7
    tall = (HIGH - LOW) / rows
    for i in range(rows):
        y = LOW + i * tall
        k.face((.9, y, .42), (X, y, .42), (X, y + tall, .42), (.9, y + tall, .42), "panel" if i % 3 != 1 else "mach", i * 2.9)
    for y in (LOW + tall * 1, LOW + tall * 2, LOW + tall * 4, LOW + tall * 5):
        k.box(X / 2 + .4, y, .5, X - .9, .32, .5, "rim", edge=.07, skip="lr")
    for x in (3.4, 6.6, 9.8):
        k.box(x, (LOW + HIGH) / 2, .52, .55, HIGH - LOW, .56, "mach", edge=.08, skip="tb", span=(0, .3), u=x)
    # The frame of the window: stripes, a row of red lamps, and the edge itself in cool light.
    k.box(.45, (LOW + HIGH) / 2, 0, .90, HIGH - LOW, 2 * Z, "warn", edge=.09, back=True, skip="tb")
    k.light((.95, LOW, .81 - .3), (1.06, LOW, .81 - .3), (1.06, HIGH, .81 - .3), (.95, HIGH, .81 - .3), "red")
    k.light((-.004, LOW, .52), (.085, LOW, .815), (.085, HIGH, .815), (-.004, HIGH, .52), "white")
    k.light((-.006, LOW, -.40), (-.006, LOW, .40), (-.006, HIGH, .40), (-.006, HIGH, -.40), "cyan")
    for i in range(6):
        k.cap((.5, -5.0 + i * 2.0, Z), (0, 0, 1), .30, "danger", 14)
    # Big wheels that push the wall.
    for x, y in ((2.2, -2.6), (5.0, 1.2), (8.2, -2.6)):
        k.at(x, y, .45).lathe([(.95, .0), (.95, .26, "rim"), (.70, .36, "rim"), (.42, .22, "mach", .6, .2)], 16, axis="z")
        k.cap((0, 0, .24), (0, 0, 1), .44, "bolt", 14)
        k.at()


@machine
def doorLeft(k):
    door(k)
    mirrored(k)


@machine
def post(k):
    """The housing at the side of the way in which a wall slides. Its middle lies at the middle of the wall."""
    k.box(0, -.8, 0, 2.2, 13.4, 2.5, "panel", edge=.12, back=True, skip="tb", span=(0, 1), u=1.2)
    for y in (-6.6, -2.4, 1.8, 5.6):
        k.box(0, y, 0, 2.5, .5, 2.8, "rim", edge=.08, back=True)
    k.light((-.10, -6.2, 1.255), (.10, -6.2, 1.255), (.10, 5.3, 1.255), (-.10, 5.3, 1.255), "red")
    for y in (-4.5, -.3, 3.7):
        k.cap((0, y, 1.27), (0, 0, 1), .62, "danger", 16)
