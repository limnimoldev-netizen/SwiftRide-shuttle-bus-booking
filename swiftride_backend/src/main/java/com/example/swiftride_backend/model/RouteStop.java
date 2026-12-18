package com.example.swiftride_backend.model;


import jakarta.persistence.*;

@Entity
@Table(
    name = "route_stops",
    uniqueConstraints = {
        @UniqueConstraint(
            columnNames = {"route_id", "stop_order"}
        )
    }
)
public class RouteStop {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "route_id", nullable = false)
    private Long routeId;

    @Column(name = "stop_name", nullable = false)
    private String stopName;

    @Column(name = "stop_order", nullable = false)
    private Integer stopOrder;

    @Column(name = "arrival_offset_mins")
    private Integer arrivalOffsetMins;

    public RouteStop() {
    }

    public Long getId() {
        return id;
    }

    public Long getRouteId() {
        return routeId;
    }

    public void setRouteId(Long routeId) {
        this.routeId = routeId;
    }

    public String getStopName() {
        return stopName;
    }

    public void setStopName(String stopName) {
        this.stopName = stopName;
    }

    public Integer getStopOrder() {
        return stopOrder;
    }

    public void setStopOrder(Integer stopOrder) {
        this.stopOrder = stopOrder;
    }

    public Integer getArrivalOffsetMins() {
        return arrivalOffsetMins;
    }

    public void setArrivalOffsetMins(Integer arrivalOffsetMins) {
        this.arrivalOffsetMins = arrivalOffsetMins;
    }
}
