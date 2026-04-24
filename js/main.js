(function () {

  var promoBtn = document.querySelector('.js-promo-btn');
  var promoDrop = document.querySelector('.js-promo-drop');

  if (promoBtn && promoDrop) {
    promoBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      promoDrop.classList.toggle('is-open');
    });
    document.addEventListener('click', function () {
      promoDrop.classList.remove('is-open');
    });
  }

  var burger = document.querySelector('.js-burger');
  var mobileMenu = document.querySelector('.js-mobile-menu');

  if (burger && mobileMenu) {
    burger.addEventListener('click', function (e) {
      e.stopPropagation();
      burger.classList.toggle('is-open');
      mobileMenu.classList.toggle('is-open');
    });
    document.addEventListener('click', function (e) {
      if (!mobileMenu.contains(e.target) && !burger.contains(e.target)) {
        burger.classList.remove('is-open');
        mobileMenu.classList.remove('is-open');
      }
    });
  }

  var footerHeadings = document.querySelectorAll('.footer__heading');
  footerHeadings.forEach(function (heading) {
    heading.addEventListener('click', function () {
      var item = heading.closest('.footer__item');
      if (!item) return;
      var subList = item.querySelector('.footer__sub-list, .footer__social-list');
      if (!subList) return;
      var isOpen = item.classList.contains('is-open');
      document.querySelectorAll('.footer__item').forEach(function (i) {
        i.classList.remove('is-open');
        var sl = i.querySelector('.footer__sub-list, .footer__social-list');
        if (sl) sl.classList.remove('is-open');
      });
      if (!isOpen) {
        item.classList.add('is-open');
        subList.classList.add('is-open');
      }
    });
  });

  var inp2 = document.querySelector('.js-inp2');
  var inp3 = document.querySelector('.js-inp3');
  var calendar = document.querySelector('.js-calendar');
  var calLeft = document.querySelector('.js-cal-left');
  var calRight = document.querySelector('.js-cal-right');

  var today = new Date();
  var viewYear = today.getFullYear();
  var viewMonth = today.getMonth();
  var selectedStart = null;
  var selectedEnd = null;

  function pad(n) { return n < 10 ? '0' + n : '' + n; }

  function formatDate(d) {
    return pad(d.getDate()) + '.' + pad(d.getMonth() + 1) + '.' + d.getFullYear();
  }

  function isSameDay(a, b) {
    return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  function isInRange(d) {
    if (!selectedStart || !selectedEnd) return false;
    var t = d.getTime();
    return t > selectedStart.getTime() && t < selectedEnd.getTime();
  }

  function renderMonth(container, year, month, navLeft, navRight) {
    var monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
    var dayNames = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

    var nav = document.createElement('div');
    nav.className = 'regis__calendar-nav';

    var leftBtn = document.createElement('button');
    leftBtn.textContent = '‹';
    if (!navLeft) leftBtn.style.visibility = 'hidden';
    else leftBtn.addEventListener('click', function () {
      viewMonth--;
      if (viewMonth < 0) { viewMonth = 11; viewYear--; }
      renderCalendar();
    });

    var rightBtn = document.createElement('button');
    rightBtn.textContent = '›';
    if (!navRight) rightBtn.style.visibility = 'hidden';
    else rightBtn.addEventListener('click', function () {
      viewMonth++;
      if (viewMonth > 11) { viewMonth = 0; viewYear++; }
      renderCalendar();
    });

    var label = document.createElement('span');
    label.textContent = monthNames[month] + ' ' + year;

    nav.appendChild(leftBtn);
    nav.appendChild(label);
    nav.appendChild(rightBtn);

    var table = document.createElement('table');
    var thead = document.createElement('thead');
    var headRow = document.createElement('tr');
    dayNames.forEach(function (d) {
      var th = document.createElement('th');
      th.textContent = d;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    var tbody = document.createElement('tbody');
    var first = new Date(year, month, 1);
    var startDay = (first.getDay() + 6) % 7;
    var daysInMonth = new Date(year, month + 1, 0).getDate();

    var row = document.createElement('tr');
    for (var i = 0; i < startDay; i++) {
      row.appendChild(document.createElement('td'));
    }

    for (var day = 1; day <= daysInMonth; day++) {
      var cell = document.createElement('td');
      var date = new Date(year, month, day);
      cell.textContent = day;

      if (isSameDay(date, selectedStart) || isSameDay(date, selectedEnd)) {
        cell.classList.add('selected');
      } else if (isInRange(date)) {
        cell.classList.add('in-range');
      }

      (function (d) {
        cell.addEventListener('click', function () {
          if (!selectedStart || (selectedStart && selectedEnd)) {
            selectedStart = d;
            selectedEnd = null;
          } else {
            if (d < selectedStart) {
              selectedEnd = selectedStart;
              selectedStart = d;
            } else {
              selectedEnd = d;
            }
          }
          if (inp2) inp2.value = selectedStart ? formatDate(selectedStart) : '';
          if (inp3) inp3.value = selectedEnd ? formatDate(selectedEnd) : '';
          renderCalendar();
          if (selectedStart && selectedEnd) {
            setTimeout(function () { calendar.classList.remove('is-open'); }, 300);
          }
        });
      })(date);

      row.appendChild(cell);
      if ((startDay + day) % 7 === 0) {
        tbody.appendChild(row);
        row = document.createElement('tr');
      }
    }
    if (row.children.length) tbody.appendChild(row);
    table.appendChild(tbody);

    container.innerHTML = '';
    container.appendChild(nav);
    container.appendChild(table);
  }

  function renderCalendar() {
    var nextMonth = viewMonth + 1;
    var nextYear = viewYear;
    if (nextMonth > 11) { nextMonth = 0; nextYear++; }
    renderMonth(calLeft, viewYear, viewMonth, true, false);
    renderMonth(calRight, nextYear, nextMonth, false, true);
  }

  function openCalendar() {
    calendar.classList.add('is-open');
    renderCalendar();
  }

  if (inp2) inp2.addEventListener('click', function (e) { e.stopPropagation(); openCalendar(); });
  if (inp3) inp3.addEventListener('click', function (e) { e.stopPropagation(); openCalendar(); });

  document.addEventListener('click', function (e) {
    if (calendar && !calendar.contains(e.target)) {
      calendar.classList.remove('is-open');
    }
  });

  if (calendar) {
    calendar.addEventListener('click', function (e) { e.stopPropagation(); });
  }

  var otzivList = document.querySelector('.js-otziv-list');
  var dots = document.querySelectorAll('.js-otziv-dot');

  if (otzivList && dots.length) {
    var currentDot = 0;
    var items = otzivList.querySelectorAll('.otziv__item');
    var perPage = window.innerWidth <= 480 ? 1 : window.innerWidth <= 768 ? 1 : 4;

    function setDot(idx) {
      dots.forEach(function (d) { d.classList.remove('otziv__dot--active'); });
      if (dots[idx]) dots[idx].classList.add('otziv__dot--active');
      currentDot = idx;
      var scrollTo = idx * otzivList.offsetWidth;
      otzivList.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener('click', function () { setDot(idx); });
    });

    otzivList.addEventListener('scroll', function () {
      var idx = Math.round(otzivList.scrollLeft / otzivList.offsetWidth);
      if (idx !== currentDot) {
        dots.forEach(function (d) { d.classList.remove('otziv__dot--active'); });
        if (dots[idx]) dots[idx].classList.add('otziv__dot--active');
        currentDot = idx;
      }
    });
  }

})();