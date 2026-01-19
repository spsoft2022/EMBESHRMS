$(document).ready(function () {

    var ttheme = "darkblue";
    var ttheme = "";

    var luname = document.getElementById("username").innerHTML

    var stn = document.getElementById("stname").innerHTML

    if (stn == "a") {
        document.getElementById("stname").style.display = "none";
        document.getElementById("rolesname").style.display = "block";
        //document.getElementById("stname").style.visibility = "hidden";
        //document.getElementById("rolesname").style.visibility = "visible";
    }
    else {
        document.getElementById("stname").style.display = "block";
        document.getElementById("rolesname").style.display = "none";

    }


    function getmenuurl(menuid) {

        $.ajax({
            type: "GET",
            url: "/Login/Getmenuurl",
            data: { menuname: menuid },
            success: function (data) {

                // Handle XML response
                if (typeof data === "string" || data instanceof XMLDocument) {

                    var xml = $(data);
                    var url = xml.find("menuurl").first().text();

                    if (url) {
                        window.location.href = url;
                        return;
                    }
                }

                // Handle JSON response (fallback)
                if (data && data.length > 0 && data[0].menuurl) {
                    window.location.href = data[0].menuurl;
                    return;
                }

                console.warn("Menu URL not found for menu id:", menuid);
            }
        });
    }


    //alert(stn)

    function getstationdis(empid) {

        var source = {
            datatype: "xml",
            datafields: [

                //  { name: 'category', type: 'string' },
                { name: 'name', type: 'string' },
                { name: 'roles', type: 'string' },


            ],
            async: false,
            record: 'showstation',
            url: '/Login/getdista',
            data: {
                featureClass1: JSON.stringify(empid),
                style: "full",
                maxRows: 50
            }, formatdata: function (data) {
                return {
                    empid: data.featureClass1,

                }
            },

        };



        var dataAdapter = new $.jqx.dataAdapter(source, { contentType: 'application/json; charset=utf-8' });
        dataAdapter.dataBind();

        var records = dataAdapter.records;



        for (var i = 0; i < records.length; i++) {
            var row = records[i];

            document.getElementById("usernamev").innerHTML = row.name;
            document.getElementById("rolesname").innerHTML = row.roles;



        };
    }


    // getstationdis(luname)


    function poprcubemenu(runame) {
        var source =
        {
            datatype: "json",
            datafields: [
                { name: 'id' },
                { name: 'parentid' },
                { name: 'text' },
                { name: 'subMenuWidth' }
            ],
            id: 'id'
        };


        $.ajax({
            type: 'GET',
            dataType: 'json',
            async: false,
            url: '/Login/Menu',
            data: {
                runame: runame
            },
            cache: false,
            contentType: 'application/json; charset=utf-8',
            success: function (data) {
                source = data;
                if (data.length === 0) {
                    // Menu is empty, add padding
                    $(".user-info").addClass("menu-empty-padding").removeClass("menu-with-items");
                } else {
                    // Menu has items, remove padding
                    $(".user-info").addClass("menu-with-items").removeClass("menu-empty-padding");

                    // Bind data to the menu
                    $('#Menu').jqxMenu({ source: data, width: '100%', height: '100%', mode: 'vertical', clickToOpen: true });
                }
            },
            error: function (ts) {
                console.error("AJAX error:", ts.responseText);
                alert("Failed to load menu data. Please try again.");
            }
        });



        //        alert(JSON.stringify(source));
        var dataAdapter = new $.jqx.dataAdapter(source);

        dataAdapter.dataBind();
        var records = dataAdapter.getRecordsHierarchy('id', 'parentid', 'items', [{ name: 'text', map: 'label' }]);


        // perform Data Binding.



        /*$('#Menu').jqxMenu({ source: records, width: '100%', height: '100%',  mode: 'vertical', clickToOpen: true });*/
        $('#Menu').jqxMenu({ source: records, width: '100%', height: '100%', mode: 'vertical', clickToOpen: true });
        $('.jqx-menu-popup').addClass('popupMenuHeight');
    }

    poprcubemenu(luname)

    var lastSelected;
    $("#Menu").on('itemclick', function (event) {
        var element = event.args;

        var submenu = $('.show');

        // Check if the submenu exists
        if (submenu.length > 0) {
            console.log(submenu)
            // Get the class of the submenu
            submenu.addClass('popupMenu');

        }

        if (lastSelected) {
            lastSelected.css("background-color", "inherit");
            //lastSelected.css("color", "white");
        };
        lastSelected = $("#" + element.id);
        lastSelected.css("background-color", "CREAM");
        lastSelected.css("color", "#black");




        var itemCount = event.args.owner.items.length;
        for (var i = 0; i < itemCount; i++) {
            if (event.args.owner.items[i].id == element.id) {
                parentId = event.args.owner.items[i].parentId;

                if (parentId != 0) {

                    getmenuurl(element.id)
                    //window.location.href = menuurl;
                }
                break;
            };
        };



    });

    var menuurl;



    $("#logout").jqxButton({ width: 50, height: 50, imgPosition: "center", imgSrc: "/lib/Support/images/logout.svg", imgWidth: 20, imgHeight: 20 });

    $("#logout").click(function () {

        $.ajax(
            {
                type: "GET", //HTTP POST Method
                url: '/Login/logout', //Controller/View
                success: function (response) {
                    //window.location.href = "/Login/Index";

                    window.location.href = '/Login/logout';
                }
            });
    })

    //$("#restoreButton").jqxButton({ width: 30, height: 25, imgPosition: "center", imgSrc: "/lib/Support/images/icon-menu-minimized-white.png", textImageRelation: "overlay", imgWidth: 20, imgHeight: 20, theme: ttheme });
    //$("#minimizeButton").jqxButton({ width: 30, height: 25, imgPosition: "center", imgSrc: "/lib/Support/images/icon-menu-small-white.png", textImageRelation: "overlay", imgWidth: 20, imgHeight: 20, theme: ttheme });
    //$('#minimizeButton').on('click', function () {

    //    $('#Menu').jqxMenu('minimize');
    //    document.getElementById("t1").style.width = "6%";
    //});

    //$('#restoreButton').on('click', function () {
    //    $('#Menu').jqxMenu('restore');
    //    document.getElementById("t1").style.width = "15%";
    //});



});



