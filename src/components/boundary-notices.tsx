const licence = `Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights to
use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of
the Software, and to permit persons to whom the Software is furnished to do so,
subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.`;

export function BoundaryNotices() {
  return (
    <details className="boundary-notices">
      <summary>Map credits and licence</summary>
      <div>
        <p>MIT License</p>
        <p>Copyright (c) 2022</p>
        <p>{licence}</p>
        <p>
          Uttar Pradesh district boundaries: the optimized district boundary
          geometry is sourced from{" "}
          <a href="https://github.com/datta07/INDIAN-SHAPEFILES">
            datta07/INDIAN-SHAPEFILES
          </a>
          , source file STATES/UTTAR PRADESH/UTTAR PRADESH_DISTRICTS.geojson.
          Data vintage: primarily 2019, with ongoing updates noted by the
          source. License: MIT.{" "}
          <a href="https://github.com/datta07/INDIAN-SHAPEFILES/blob/master/LICENSE">
            Source license
          </a>
          .
        </p>
        <p>Copyright (c) 2021 Datta Kumawat</p>
        <p>{licence}</p>
      </div>
    </details>
  );
}
