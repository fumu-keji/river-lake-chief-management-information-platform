<template>
  <div id="page_1" class="page_1">
    <normal-component id="normal_1" ref="normal_1" class="normal_1">
      <normal-component id="normal_2" ref="normal_2" class="normal_2">
        <normal-component id="normal_3" ref="normal_3" class="normal_3">
          <text-component
            id="text_1"
            ref="text_1"
            class="text_1"
            columnAlign="normal"
            rowAlign="center"
            letterSpacing="6"
            text=" 河湖长制管理信息平台 "
          />
          <flex-component id="flex_1" ref="flex_1" class="flex_1">
            <text-component
              id="text_2"
              ref="text_2"
              class="text_2"
              rowAlign="center"
              text=" 河湖全景 "
              @click="text2Click"
            />
            <text-component
              id="text_3"
              ref="text_3"
              class="text_3"
              rowAlign="center"
              text=" 事务监管 "
              @click="text3Click"
            />
          </flex-component>
          <flex-component id="flex_2" ref="flex_2" class="flex_2">
            <text-component
              id="text_4"
              ref="text_4"
              class="text_4"
              rowAlign="center"
              text=" 履职评估 "
              @click="text4Click"
            />
            <text-component
              id="text_5"
              ref="text_5"
              class="text_5"
              rowAlign="center"
              text=" 决策分析 "
              @click="text5Click"
            />
          </flex-component>
        </normal-component>
        <flex-component id="flex_3" ref="flex_3" class="flex_3">
          <normal-component id="normal_4" ref="normal_4" class="normal_4">
            <normal-component id="normal_5" ref="normal_5" class="normal_5">
              <text-component
                id="text_8"
                ref="text_8"
                class="text_8"
                letterSpacing="2"
                text=" 问题发现区 "
              />
              <custom-1 class="custom_1" />
            </normal-component>
            <normal-component id="normal_6" ref="normal_6" class="normal_6">
              <text-component
                id="text_9"
                ref="text_9"
                class="text_9"
                letterSpacing="2"
                text=" 问题分布热力图 "
              />
              <custom-2 class="custom_2" />
            </normal-component>
            <normal-component id="normal_7" ref="normal_7" class="normal_7">
              <text-component
                id="text_10"
                ref="text_10"
                class="text_10"
                letterSpacing="2"
                text=" 问题类型统计 "
              />
              <custom-3 class="custom_3" />
            </normal-component>
          </normal-component>
          <normal-component id="normal_8" ref="normal_8" class="normal_8">
            <flex-component id="flex_4" ref="flex_4" class="flex_4">
              <flex-component id="flex_5" ref="flex_5" class="flex_5">
                <image-component
                  id="image_1"
                  ref="image_1"
                  class="image_1"
                  fit=""
                  src="8319594938761254.png"
                />
                <flex-component id="flex_6" ref="flex_6" class="flex_6">
                  <text-component
                    id="text_11"
                    ref="text_11"
                    class="text_11"
                    text="待处理问题数"
                  />
                  <text-component
                    id="text_12"
                    ref="text_12"
                    class="text_12"
                    text=" 238 "
                  />
                </flex-component>
              </flex-component>
              <flex-component id="flex_7" ref="flex_7" class="flex_7">
                <image-component
                  id="image_2"
                  ref="image_2"
                  class="image_2"
                  fit=""
                  src="8319594938761254.png"
                />
                <flex-component id="flex_8" ref="flex_8" class="flex_8">
                  <text-component
                    id="text_13"
                    ref="text_13"
                    class="text_13"
                    text="处理中任务数"
                  />
                  <text-component
                    id="text_14"
                    ref="text_14"
                    class="text_14"
                    text=" 156 "
                  />
                </flex-component>
              </flex-component>
              <flex-component id="flex_9" ref="flex_9" class="flex_9">
                <image-component
                  id="image_3"
                  ref="image_3"
                  class="image_3"
                  fit=""
                  src="8319594938761254.png"
                />
                <flex-component id="flex_10" ref="flex_10" class="flex_10">
                  <text-component
                    id="text_15"
                    ref="text_15"
                    class="text_15"
                    text="已完成任务数"
                  />
                  <text-component
                    id="text_16"
                    ref="text_16"
                    class="text_16"
                    text=" 892 "
                  />
                </flex-component>
              </flex-component>
              <flex-component id="flex_11" ref="flex_11" class="flex_11">
                <image-component
                  id="image_4"
                  ref="image_4"
                  class="image_4"
                  fit=""
                  src="8319594938761254.png"
                />
                <flex-component id="flex_12" ref="flex_12" class="flex_12">
                  <text-component
                    id="text_17"
                    ref="text_17"
                    class="text_17"
                    text="超期任务数"
                  />
                  <text-component
                    id="text_18"
                    ref="text_18"
                    class="text_18"
                    text=" 42 "
                  />
                </flex-component>
              </flex-component>
              <flex-component id="flex_13" ref="flex_13" class="flex_13">
                <image-component
                  id="image_5"
                  ref="image_5"
                  class="image_5"
                  fit=""
                  src="8319594938761254.png"
                />
                <flex-component id="flex_14" ref="flex_14" class="flex_14">
                  <text-component
                    id="text_19"
                    ref="text_19"
                    class="text_19"
                    text="整改完成率"
                  />
                  <text-component
                    id="text_20"
                    ref="text_20"
                    class="text_20"
                    text=" 87.6% "
                  />
                </flex-component>
              </flex-component>
            </flex-component>
            <flex-component id="flex_15" ref="flex_15" class="flex_15">
              <text-component
                id="text_21"
                ref="text_21"
                class="text_21"
                letterSpacing="2"
                text=" 任务派遣区 "
              />
              <flex-component id="flex_16" ref="flex_16" class="flex_16">
                <flex-component id="flex_17" ref="flex_17" class="flex_17">
                  <text-component
                    id="text_22"
                    ref="text_22"
                    class="text_22"
                    text="河道清理任务"
                  />
                  <tag-component
                    id="tag_1"
                    ref="tag_1"
                    class="tag_1"
                    type="warning"
                    tagText="紧急"
                  />
                  <text-component
                    id="text_23"
                    ref="text_23"
                    class="text_23"
                    text="环保部门"
                  />
                </flex-component>
                <flex-component id="flex_18" ref="flex_18" class="flex_18">
                  <text-component
                    id="text_24"
                    ref="text_24"
                    class="text_24"
                    text="水质监测任务"
                  />
                  <tag-component
                    id="tag_2"
                    ref="tag_2"
                    class="tag_2"
                    type="info"
                    tagText="普通"
                  />
                  <text-component
                    id="text_25"
                    ref="text_25"
                    class="text_25"
                    text="水利部门"
                  />
                </flex-component>
                <flex-component id="flex_19" ref="flex_19" class="flex_19">
                  <text-component
                    id="text_26"
                    ref="text_26"
                    class="text_26"
                    text="排污口排查"
                  />
                  <tag-component
                    id="tag_3"
                    ref="tag_3"
                    class="tag_3"
                    type="danger"
                    tagText="特急"
                  />
                  <text-component
                    id="text_27"
                    ref="text_27"
                    class="text_27"
                    text="城管部门"
                  />
                </flex-component>
                <flex-component id="flex_20" ref="flex_20" class="flex_20">
                  <text-component
                    id="text_28"
                    ref="text_28"
                    class="text_28"
                    text="岸线整治任务"
                  />
                  <tag-component
                    id="tag_4"
                    ref="tag_4"
                    class="tag_4"
                    type="warning"
                    tagText="紧急"
                  />
                  <text-component
                    id="text_29"
                    ref="text_29"
                    class="text_29"
                    text="规划部门"
                  />
                </flex-component>
              </flex-component>
              <text-component
                id="text_30"
                ref="text_30"
                class="text_30"
                letterSpacing="2"
                text=" 处置跟踪区 "
              />
              <flex-component id="flex_21" ref="flex_21" class="flex_21">
                <flex-component id="flex_22" ref="flex_22" class="flex_22">
                  <flex-component id="flex_23" ref="flex_23" class="flex_23">
                    <text-component
                      id="text_31"
                      ref="text_31"
                      class="text_31"
                      text="河道清理"
                    />
                    <text-component
                      id="text_32"
                      ref="text_32"
                      class="text_32"
                      text="75%"
                    />
                  </flex-component>
                  <normal-component
                    id="normal_9"
                    ref="normal_9"
                    class="normal_9"
                  >
                    <normal-component
                      id="normal_10"
                      ref="normal_10"
                      class="normal_10"
                    >
                    </normal-component>
                  </normal-component>
                </flex-component>
                <flex-component id="flex_24" ref="flex_24" class="flex_24">
                  <flex-component id="flex_25" ref="flex_25" class="flex_25">
                    <text-component
                      id="text_33"
                      ref="text_33"
                      class="text_33"
                      text="水质监测"
                    />
                    <text-component
                      id="text_34"
                      ref="text_34"
                      class="text_34"
                      text="90%"
                    />
                  </flex-component>
                  <normal-component
                    id="normal_11"
                    ref="normal_11"
                    class="normal_11"
                  >
                    <normal-component
                      id="normal_12"
                      ref="normal_12"
                      class="normal_12"
                    >
                    </normal-component>
                  </normal-component>
                </flex-component>
                <flex-component id="flex_26" ref="flex_26" class="flex_26">
                  <flex-component id="flex_27" ref="flex_27" class="flex_27">
                    <text-component
                      id="text_35"
                      ref="text_35"
                      class="text_35"
                      text="排污口排查"
                    />
                    <text-component
                      id="text_36"
                      ref="text_36"
                      class="text_36"
                      text="45%"
                    />
                  </flex-component>
                  <normal-component
                    id="normal_13"
                    ref="normal_13"
                    class="normal_13"
                  >
                    <normal-component
                      id="normal_14"
                      ref="normal_14"
                      class="normal_14"
                    >
                    </normal-component>
                  </normal-component>
                </flex-component>
                <flex-component id="flex_28" ref="flex_28" class="flex_28">
                  <flex-component id="flex_29" ref="flex_29" class="flex_29">
                    <text-component
                      id="text_37"
                      ref="text_37"
                      class="text_37"
                      text="岸线整治"
                    />
                    <text-component
                      id="text_38"
                      ref="text_38"
                      class="text_38"
                      text="60%"
                    />
                  </flex-component>
                  <normal-component
                    id="normal_15"
                    ref="normal_15"
                    class="normal_15"
                  >
                    <normal-component
                      id="normal_16"
                      ref="normal_16"
                      class="normal_16"
                    >
                    </normal-component>
                  </normal-component>
                </flex-component>
              </flex-component>
            </flex-component>
          </normal-component>
          <normal-component id="normal_17" ref="normal_17" class="normal_17">
            <normal-component id="normal_18" ref="normal_18" class="normal_18">
              <text-component
                id="text_39"
                ref="text_39"
                class="text_39"
                letterSpacing="2"
                text=" 效果评估区 "
              />
              <flex-component id="flex_30" ref="flex_30" class="flex_30">
                <flex-component id="flex_31" ref="flex_31" class="flex_31">
                  <flex-component id="flex_32" ref="flex_32" class="flex_32">
                    <text-component
                      id="text_40"
                      ref="text_40"
                      class="text_40"
                      text="整改前水质"
                    />
                    <text-component
                      id="text_41"
                      ref="text_41"
                      class="text_41"
                      text="IV类 "
                    />
                  </flex-component>
                  <flex-component id="flex_33" ref="flex_33" class="flex_33">
                    <text-component
                      id="text_42"
                      ref="text_42"
                      class="text_42"
                      text="整改后水质"
                    />
                    <text-component
                      id="text_43"
                      ref="text_43"
                      class="text_43"
                      text="II类 "
                    />
                  </flex-component>
                </flex-component>
                <flex-component id="flex_34" ref="flex_34" class="flex_34">
                  <flex-component id="flex_35" ref="flex_35" class="flex_35">
                    <text-component
                      id="text_44"
                      ref="text_44"
                      class="text_44"
                      text="污染源数量"
                    />
                    <text-component
                      id="text_45"
                      ref="text_45"
                      class="text_45"
                      text="18个 "
                    />
                  </flex-component>
                  <flex-component id="flex_36" ref="flex_36" class="flex_36">
                    <text-component
                      id="text_46"
                      ref="text_46"
                      class="text_46"
                      text="已治理数量"
                    />
                    <text-component
                      id="text_47"
                      ref="text_47"
                      class="text_47"
                      text="15个 "
                    />
                  </flex-component>
                </flex-component>
                <flex-component id="flex_37" ref="flex_37" class="flex_37">
                  <flex-component id="flex_38" ref="flex_38" class="flex_38">
                    <text-component
                      id="text_48"
                      ref="text_48"
                      class="text_48"
                      text="生态恢复率"
                    />
                    <text-component
                      id="text_49"
                      ref="text_49"
                      class="text_49"
                      text="83.3% "
                    />
                  </flex-component>
                  <flex-component id="flex_39" ref="flex_39" class="flex_39">
                    <text-component
                      id="text_50"
                      ref="text_50"
                      class="text_50"
                      text="满意度评分"
                    />
                    <text-component
                      id="text_51"
                      ref="text_51"
                      class="text_51"
                      text="4.8分 "
                    />
                  </flex-component>
                </flex-component>
              </flex-component>
            </normal-component>
            <normal-component id="normal_19" ref="normal_19" class="normal_19">
              <text-component
                id="text_52"
                ref="text_52"
                class="text_52"
                letterSpacing="2"
                text=" 整改前后对比 "
              />
              <custom-4 class="custom_4" />
            </normal-component>
            <normal-component id="normal_20" ref="normal_20" class="normal_20">
              <text-component
                id="text_53"
                ref="text_53"
                class="text_53"
                letterSpacing="2"
                text=" 处置时效分析 "
              />
              <custom-5 class="custom_5" />
            </normal-component>
          </normal-component>
        </flex-component>
        <normal-component id="normal_21" ref="normal_21" class="normal_21">
        </normal-component>
      </normal-component>
    </normal-component>
  </div>
</template>
<script>
import mixin from "./SupervisionDashboard";
import mixinConfig from "./SupervisionDashboardConfig";
import Custom5 from "./customChartComponent/Custom5.vue";
import Custom4 from "./customChartComponent/Custom4.vue";
import Custom3 from "./customChartComponent/Custom3.vue";
import Custom2 from "./customChartComponent/Custom2.vue";
import Custom1 from "./customChartComponent/Custom1.vue";
export default {
  mixins: [mixin, mixinConfig],
  name: "SupervisionDashboard",
  components: {
    Custom5,
    Custom4,
    Custom3,
    Custom2,
    Custom1,
  },
  data() {
    return {
      modelOption: {},
    };
  },
  created() {},
  watch: {},
  mounted() {},
  methods: {
    /**
     * 跳转
     */
    text2Click() {
      // 当前页面跳转
      this.$router.push({ name: "RiverLakeDashboard" });
    },

    /**
     * 跳转
     */
    text3Click() {
      // 当前页面跳转
      this.$router.push({ name: "SupervisionDashboard" });
    },

    /**
     * 跳转
     */
    text4Click() {
      // 当前页面跳转
      this.$router.push({ name: "PerformanceDashboard" });
    },

    /**
     * 跳转
     */
    text5Click() {
      // 当前页面跳转
      this.$router.push({ name: "DecisionDashboard" });
    },
  },
};
</script>
<style lang="less" scoped>
.page_1 {
  min-width: 1300px;
  height: 100%;
  overflow: auto;
  position: relative;
  background-color: #fff;
  box-sizing: border-box;
  overflow: auto;
  .normal_1 {
    width: 100%;
    box-sizing: border-box;
    position: relative;
    height: 100%;
    .normal_2 {
      background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319591381991462.png");
      width: 100%;
      box-sizing: border-box;
      background-size: 100% 100%;
      background-position: center;
      background-repeat: no-repeat;
      height: 100%;
      .normal_3 {
        background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319591463780390.png");
        width: 100%;
        box-sizing: border-box;
        background-size: 100% 100%;
        position: relative;
        background-position: center;
        background-repeat: no-repeat;
        height: 116px;
        .text_1 {
          color: #daebff;
          background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319591491043366.png");
          display: flex;
          box-sizing: border-box;
          transform: translateX(-50%);
          top: 0px;
          left: 50%;
          width: 547px;
          font-size: 40px;
          background-size: 100% 100%;
          position: absolute;
          background-position: center;
          background-repeat: no-repeat;
          text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.83);
          font-weight: bold;
          height: 100%;
        }
        .flex_1 {
          align-items: center;
          top: 22px;
          flex-wrap: nowrap;
          left: 150px;
          display: flex;
          width: 450px;
          box-sizing: border-box;
          position: absolute;
          justify-content: space-around;
          .text_2 {
            cursor: pointer;
            color: #fff;
            display: flex;
            width: 130px;
            box-sizing: border-box;
            font-size: 14px;
            height: 37px;
          }
          .text_3 {
            cursor: pointer;
            color: #fff;
            background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319596723437606.png");
            display: flex;
            width: 130px;
            box-sizing: border-box;
            font-size: 14px;
            background-size: 100% 100%;
            background-position: center;
            background-repeat: no-repeat;
            height: 37px;
          }
        }
        .flex_2 {
          align-items: center;
          top: 22px;
          flex-wrap: nowrap;
          display: flex;
          width: 450px;
          box-sizing: border-box;
          right: 150px;
          position: absolute;
          justify-content: space-around;
          .text_4 {
            cursor: pointer;
            color: #fff;
            display: flex;
            width: 130px;
            box-sizing: border-box;
            font-size: 14px;
            height: 37px;
          }
          .text_5 {
            cursor: pointer;
            color: #fff;
            display: flex;
            width: 114px;
            box-sizing: border-box;
            font-size: 14px;
            height: 34px;
          }
        }
      }
      .flex_3 {
        padding: 0px 14px 14px;
        margin: -25px 0px 0px 0px;
        flex-wrap: nowrap;
        display: flex;
        width: 100%;
        box-sizing: border-box;
        justify-content: flex-start;
        margin-top: -25px;
        height: calc(100% - 136px);
        .normal_4 {
          width: 415px;
          box-sizing: border-box;
          height: 100%;
          .normal_5 {
            width: 100%;
            box-sizing: border-box;
            height: calc(33.3333% - 10px);
            .text_8 {
              padding: 0px 0px 0px 10px;
              color: #fff;
              background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319592707391526.png");
              display: flex;
              box-sizing: border-box;
              padding-bottom: 0px;
              width: 100%;
              font-size: 20px;
              background-size: 100% 100%;
              background-position: center;
              background-repeat: no-repeat;
              text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.83);
              padding-left: 10px;
              font-weight: bold;
              height: 51px;
            }
            .custom_1 {
              width: 100%;
              box-sizing: border-box;
              height: calc(100% - 51px);
            }
          }
          .normal_6 {
            width: 100%;
            margin: 15px 0;
            box-sizing: border-box;
            height: calc(33.3333% - 10px);
            .text_9 {
              padding: 0px 0px 0px 10px;
              color: #fff;
              background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319592707391526.png");
              display: flex;
              box-sizing: border-box;
              padding-bottom: 0px;
              width: 100%;
              font-size: 20px;
              background-size: 100% 100%;
              background-position: center;
              background-repeat: no-repeat;
              text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.83);
              padding-left: 10px;
              font-weight: bold;
              height: 51px;
            }
            .custom_2 {
              width: 100%;
              box-sizing: border-box;
              height: calc(100% - 51px);
            }
          }
          .normal_7 {
            width: 100%;
            box-sizing: border-box;
            height: calc(33.3333% - 10px);
            .text_10 {
              padding: 0px 0px 0px 10px;
              color: #fff;
              background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319592707391526.png");
              display: flex;
              box-sizing: border-box;
              padding-bottom: 0px;
              width: 100%;
              font-size: 20px;
              background-size: 100% 100%;
              background-position: center;
              background-repeat: no-repeat;
              text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.83);
              padding-left: 10px;
              font-weight: bold;
              height: 51px;
            }
            .custom_3 {
              width: 100%;
              box-sizing: border-box;
              height: calc(100% - 51px);
            }
          }
        }
        .normal_8 {
          width: calc(100% - 830px);
          padding: 10px 20px 20px;
          box-sizing: border-box;
          height: 100%;
          .flex_4 {
            flex-wrap: nowrap;
            display: flex;
            width: 100%;
            box-sizing: border-box;
            justify-content: space-around;
            height: 60px;
            .flex_5 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              justify-content: flex-start;
              height: 100%;
              .image_1 {
                margin-right: 5px;
                width: 60px;
                margin: 0px 5px 0px 0px;
                box-sizing: border-box;
                height: 60px;
              }
              .flex_6 {
                flex-wrap: nowrap;
                flex-direction: column;
                display: flex;
                box-sizing: border-box;
                justify-content: space-around;
                height: 100%;
                .text_11 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #fff;
                  display: flex;
                }
                .text_12 {
                  font-size: 18px;
                  box-sizing: border-box;
                  color: #fff;
                  font-weight: bold;
                  display: flex;
                }
              }
            }
            .flex_7 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              justify-content: flex-start;
              height: 100%;
              .image_2 {
                margin-right: 5px;
                width: 60px;
                margin: 0px 5px 0px 0px;
                box-sizing: border-box;
                height: 60px;
              }
              .flex_8 {
                flex-wrap: nowrap;
                flex-direction: column;
                display: flex;
                box-sizing: border-box;
                justify-content: space-around;
                height: 100%;
                .text_13 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #fff;
                  display: flex;
                }
                .text_14 {
                  font-size: 18px;
                  box-sizing: border-box;
                  color: #fff;
                  font-weight: bold;
                  display: flex;
                }
              }
            }
            .flex_9 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              justify-content: flex-start;
              height: 100%;
              .image_3 {
                margin-right: 5px;
                width: 60px;
                margin: 0px 5px 0px 0px;
                box-sizing: border-box;
                height: 60px;
              }
              .flex_10 {
                flex-wrap: nowrap;
                flex-direction: column;
                display: flex;
                box-sizing: border-box;
                justify-content: space-around;
                height: 100%;
                .text_15 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #fff;
                  display: flex;
                }
                .text_16 {
                  font-size: 18px;
                  box-sizing: border-box;
                  color: #fff;
                  font-weight: bold;
                  display: flex;
                }
              }
            }
            .flex_11 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              justify-content: flex-start;
              height: 100%;
              .image_4 {
                margin-right: 5px;
                width: 60px;
                margin: 0px 5px 0px 0px;
                box-sizing: border-box;
                height: 60px;
              }
              .flex_12 {
                flex-wrap: nowrap;
                flex-direction: column;
                display: flex;
                box-sizing: border-box;
                justify-content: space-around;
                height: 100%;
                .text_17 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #fff;
                  display: flex;
                }
                .text_18 {
                  font-size: 18px;
                  box-sizing: border-box;
                  color: #fff;
                  font-weight: bold;
                  display: flex;
                }
              }
            }
            .flex_13 {
              align-items: center;
              flex-wrap: nowrap;
              display: flex;
              box-sizing: border-box;
              justify-content: flex-start;
              height: 100%;
              .image_5 {
                margin-right: 5px;
                width: 60px;
                margin: 0px 5px 0px 0px;
                box-sizing: border-box;
                height: 60px;
              }
              .flex_14 {
                flex-wrap: nowrap;
                flex-direction: column;
                display: flex;
                box-sizing: border-box;
                justify-content: space-around;
                height: 100%;
                .text_19 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #fff;
                  display: flex;
                }
                .text_20 {
                  font-size: 18px;
                  box-sizing: border-box;
                  color: #fff;
                  font-weight: bold;
                  display: flex;
                }
              }
            }
          }
          .flex_15 {
            padding: 10px;
            flex-wrap: nowrap;
            flex-direction: column;
            display: flex;
            gap: 10px;
            width: 100%;
            box-sizing: border-box;
            justify-content: flex-start;
            height: calc(100% - 60px);
            .text_21 {
              color: #fff;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              font-size: 20px;
              text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.83);
              font-weight: bold;
              height: 40px;
            }
            .flex_16 {
              border: 1px solid #3a81c7;
              padding: 10px;
              flex-direction: column;
              display: flex;
              box-sizing: border-box;
              justify-content: flex-start;
              border-radius: 8px;
              flex-wrap: nowrap;
              flex: 1;
              background: rgba(17, 70, 126, 0.2);
              gap: 8px;
              width: 100%;
              .flex_17 {
                padding: 8px;
                align-items: center;
                border-radius: 4px;
                flex-wrap: nowrap;
                background: rgba(58, 129, 199, 0.3);
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                .text_22 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #fff;
                  display: flex;
                }
                .tag_1 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
                .text_23 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #68eaff;
                  display: flex;
                }
              }
              .flex_18 {
                padding: 8px;
                align-items: center;
                border-radius: 4px;
                flex-wrap: nowrap;
                background: rgba(58, 129, 199, 0.3);
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                .text_24 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #fff;
                  display: flex;
                }
                .tag_2 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
                .text_25 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #68eaff;
                  display: flex;
                }
              }
              .flex_19 {
                padding: 8px;
                align-items: center;
                border-radius: 4px;
                flex-wrap: nowrap;
                background: rgba(58, 129, 199, 0.3);
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                .text_26 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #fff;
                  display: flex;
                }
                .tag_3 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
                .text_27 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #68eaff;
                  display: flex;
                }
              }
              .flex_20 {
                padding: 8px;
                align-items: center;
                border-radius: 4px;
                flex-wrap: nowrap;
                background: rgba(58, 129, 199, 0.3);
                display: flex;
                box-sizing: border-box;
                justify-content: space-between;
                .text_28 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #fff;
                  display: flex;
                }
                .tag_4 {
                  box-sizing: border-box;
                  display: inline-flex;
                }
                .text_29 {
                  font-size: 14px;
                  box-sizing: border-box;
                  color: #68eaff;
                  display: flex;
                }
              }
            }
            .text_30 {
              color: #fff;
              display: flex;
              width: 100%;
              box-sizing: border-box;
              font-size: 20px;
              text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.83);
              font-weight: bold;
              height: 40px;
            }
            .flex_21 {
              border: 1px solid #3a81c7;
              padding: 10px;
              flex-direction: column;
              display: flex;
              box-sizing: border-box;
              justify-content: flex-start;
              border-radius: 8px;
              flex-wrap: nowrap;
              flex: 1;
              background: rgba(17, 70, 126, 0.2);
              gap: 8px;
              width: 100%;
              .flex_22 {
                flex-wrap: nowrap;
                flex-direction: column;
                display: flex;
                gap: 4px;
                box-sizing: border-box;
                justify-content: flex-start;
                .flex_23 {
                  box-sizing: border-box;
                  align-items: center;
                  flex-wrap: nowrap;
                  justify-content: space-between;
                  display: flex;
                  .text_31 {
                    font-size: 14px;
                    box-sizing: border-box;
                    color: #fff;
                    display: flex;
                  }
                  .text_32 {
                    font-size: 14px;
                    box-sizing: border-box;
                    color: #68eaff;
                    display: flex;
                  }
                }
                .normal_9 {
                  overflow-x: hidden;
                  overflow-y: hidden;
                  overflow: hidden;
                  border-radius: 4px;
                  background: rgba(255, 255, 255, 0.1);
                  width: 100%;
                  box-sizing: border-box;
                  height: 8px;
                  .normal_10 {
                    width: 75%;
                    box-sizing: border-box;
                    border-radius: 4px;
                    background: linear-gradient(90deg, #3a81c7, #4ea8ff);
                    height: 100%;
                  }
                }
              }
              .flex_24 {
                flex-wrap: nowrap;
                flex-direction: column;
                display: flex;
                gap: 4px;
                box-sizing: border-box;
                justify-content: flex-start;
                .flex_25 {
                  box-sizing: border-box;
                  align-items: center;
                  flex-wrap: nowrap;
                  justify-content: space-between;
                  display: flex;
                  .text_33 {
                    font-size: 14px;
                    box-sizing: border-box;
                    color: #fff;
                    display: flex;
                  }
                  .text_34 {
                    font-size: 14px;
                    box-sizing: border-box;
                    color: #68eaff;
                    display: flex;
                  }
                }
                .normal_11 {
                  overflow-x: hidden;
                  overflow-y: hidden;
                  overflow: hidden;
                  border-radius: 4px;
                  background: rgba(255, 255, 255, 0.1);
                  width: 100%;
                  box-sizing: border-box;
                  height: 8px;
                  .normal_12 {
                    width: 90%;
                    box-sizing: border-box;
                    border-radius: 4px;
                    background: linear-gradient(90deg, #3a81c7, #4ea8ff);
                    height: 100%;
                  }
                }
              }
              .flex_26 {
                flex-wrap: nowrap;
                flex-direction: column;
                display: flex;
                gap: 4px;
                box-sizing: border-box;
                justify-content: flex-start;
                .flex_27 {
                  box-sizing: border-box;
                  align-items: center;
                  flex-wrap: nowrap;
                  justify-content: space-between;
                  display: flex;
                  .text_35 {
                    font-size: 14px;
                    box-sizing: border-box;
                    color: #fff;
                    display: flex;
                  }
                  .text_36 {
                    font-size: 14px;
                    box-sizing: border-box;
                    color: #68eaff;
                    display: flex;
                  }
                }
                .normal_13 {
                  overflow-x: hidden;
                  overflow-y: hidden;
                  overflow: hidden;
                  border-radius: 4px;
                  background: rgba(255, 255, 255, 0.1);
                  width: 100%;
                  box-sizing: border-box;
                  height: 8px;
                  .normal_14 {
                    width: 45%;
                    box-sizing: border-box;
                    border-radius: 4px;
                    background: linear-gradient(90deg, #3a81c7, #4ea8ff);
                    height: 100%;
                  }
                }
              }
              .flex_28 {
                flex-wrap: nowrap;
                flex-direction: column;
                display: flex;
                gap: 4px;
                box-sizing: border-box;
                justify-content: flex-start;
                .flex_29 {
                  box-sizing: border-box;
                  align-items: center;
                  flex-wrap: nowrap;
                  justify-content: space-between;
                  display: flex;
                  .text_37 {
                    font-size: 14px;
                    box-sizing: border-box;
                    color: #fff;
                    display: flex;
                  }
                  .text_38 {
                    font-size: 14px;
                    box-sizing: border-box;
                    color: #68eaff;
                    display: flex;
                  }
                }
                .normal_15 {
                  overflow-x: hidden;
                  overflow-y: hidden;
                  overflow: hidden;
                  border-radius: 4px;
                  background: rgba(255, 255, 255, 0.1);
                  width: 100%;
                  box-sizing: border-box;
                  height: 8px;
                  .normal_16 {
                    width: 60%;
                    box-sizing: border-box;
                    border-radius: 4px;
                    background: linear-gradient(90deg, #3a81c7, #4ea8ff);
                    height: 100%;
                  }
                }
              }
            }
          }
        }
        .normal_17 {
          width: 415px;
          box-sizing: border-box;
          height: 100%;
          .normal_18 {
            width: 100%;
            box-sizing: border-box;
            height: calc(33.3333% - 10px);
            .text_39 {
              padding: 0px 0px 0px 10px;
              color: #fff;
              background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319592707391526.png");
              display: flex;
              box-sizing: border-box;
              padding-bottom: 0px;
              width: 100%;
              font-size: 20px;
              background-size: 100% 100%;
              background-position: center;
              background-repeat: no-repeat;
              text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.83);
              padding-left: 10px;
              font-weight: bold;
              height: 51px;
            }
            .flex_30 {
              padding: 10px 10px 0 10px;
              flex-wrap: nowrap;
              flex-direction: column;
              display: flex;
              gap: 10px;
              width: 100%;
              box-sizing: border-box;
              justify-content: flex-start;
              height: calc(100% - 51px);
              .flex_31 {
                flex-wrap: nowrap;
                flex: 1;
                display: flex;
                gap: 15px;
                width: 100%;
                box-sizing: border-box;
                justify-content: flex-start;
                .flex_32 {
                  padding: 0px 0px 0px 68px;
                  flex-direction: column;
                  background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319595748261926.png");
                  display: flex;
                  box-sizing: border-box;
                  justify-content: center;
                  flex-wrap: nowrap;
                  flex: 1;
                  background-size: 100% 100%;
                  background-position: center;
                  background-repeat: no-repeat;
                  padding-left: 68px;
                  height: 100%;
                  .text_40 {
                    margin: 4px 0px 0px 0px;
                    color: #fff;
                    display: flex;
                    width: 100%;
                    box-sizing: border-box;
                    font-size: 14px;
                    margin-top: 4px;
                  }
                  .text_41 {
                    margin: 2px 0px 0px 0px;
                    color: #68eaff;
                    display: flex;
                    width: 100%;
                    box-sizing: border-box;
                    font-size: 16px;
                    margin-top: 2px;
                  }
                }
                .flex_33 {
                  padding: 0px 0px 0px 68px;
                  flex-direction: column;
                  background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319595748261926.png");
                  display: flex;
                  box-sizing: border-box;
                  justify-content: center;
                  flex-wrap: nowrap;
                  flex: 1;
                  background-size: 100% 100%;
                  background-position: center;
                  background-repeat: no-repeat;
                  padding-left: 68px;
                  height: 100%;
                  .text_42 {
                    margin: 4px 0px 0px 0px;
                    color: #fff;
                    display: flex;
                    width: 100%;
                    box-sizing: border-box;
                    font-size: 14px;
                    margin-top: 4px;
                  }
                  .text_43 {
                    margin: 2px 0px 0px 0px;
                    color: #68eaff;
                    display: flex;
                    width: 100%;
                    box-sizing: border-box;
                    font-size: 16px;
                    margin-top: 2px;
                  }
                }
              }
              .flex_34 {
                flex-wrap: nowrap;
                flex: 1;
                display: flex;
                gap: 15px;
                width: 100%;
                box-sizing: border-box;
                justify-content: flex-start;
                .flex_35 {
                  padding: 0px 0px 0px 68px;
                  flex-direction: column;
                  background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319595748261926.png");
                  display: flex;
                  box-sizing: border-box;
                  justify-content: center;
                  flex-wrap: nowrap;
                  flex: 1;
                  background-size: 100% 100%;
                  background-position: center;
                  background-repeat: no-repeat;
                  padding-left: 68px;
                  height: 100%;
                  .text_44 {
                    margin: 4px 0px 0px 0px;
                    color: #fff;
                    display: flex;
                    width: 100%;
                    box-sizing: border-box;
                    font-size: 14px;
                    margin-top: 4px;
                  }
                  .text_45 {
                    margin: 2px 0px 0px 0px;
                    color: #68eaff;
                    display: flex;
                    width: 100%;
                    box-sizing: border-box;
                    font-size: 16px;
                    margin-top: 2px;
                  }
                }
                .flex_36 {
                  padding: 0px 0px 0px 68px;
                  flex-direction: column;
                  background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319595748261926.png");
                  display: flex;
                  box-sizing: border-box;
                  justify-content: center;
                  flex-wrap: nowrap;
                  flex: 1;
                  background-size: 100% 100%;
                  background-position: center;
                  background-repeat: no-repeat;
                  padding-left: 68px;
                  height: 100%;
                  .text_46 {
                    margin: 4px 0px 0px 0px;
                    color: #fff;
                    display: flex;
                    width: 100%;
                    box-sizing: border-box;
                    font-size: 14px;
                    margin-top: 4px;
                  }
                  .text_47 {
                    margin: 2px 0px 0px 0px;
                    color: #68eaff;
                    display: flex;
                    width: 100%;
                    box-sizing: border-box;
                    font-size: 16px;
                    margin-top: 2px;
                  }
                }
              }
              .flex_37 {
                flex-wrap: nowrap;
                flex: 1;
                display: flex;
                gap: 15px;
                width: 100%;
                box-sizing: border-box;
                justify-content: flex-start;
                .flex_38 {
                  padding: 0px 0px 0px 68px;
                  flex-direction: column;
                  background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319595748261926.png");
                  display: flex;
                  box-sizing: border-box;
                  justify-content: center;
                  flex-wrap: nowrap;
                  flex: 1;
                  background-size: 100% 100%;
                  background-position: center;
                  background-repeat: no-repeat;
                  padding-left: 68px;
                  height: 100%;
                  .text_48 {
                    margin: 4px 0px 0px 0px;
                    color: #fff;
                    display: flex;
                    width: 100%;
                    box-sizing: border-box;
                    font-size: 14px;
                    margin-top: 4px;
                  }
                  .text_49 {
                    margin: 2px 0px 0px 0px;
                    color: #68eaff;
                    display: flex;
                    width: 100%;
                    box-sizing: border-box;
                    font-size: 16px;
                    margin-top: 2px;
                  }
                }
                .flex_39 {
                  padding: 0px 0px 0px 68px;
                  flex-direction: column;
                  background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319595748261926.png");
                  display: flex;
                  box-sizing: border-box;
                  justify-content: center;
                  flex-wrap: nowrap;
                  flex: 1;
                  background-size: 100% 100%;
                  background-position: center;
                  background-repeat: no-repeat;
                  padding-left: 68px;
                  height: 100%;
                  .text_50 {
                    margin: 4px 0px 0px 0px;
                    color: #fff;
                    display: flex;
                    width: 100%;
                    box-sizing: border-box;
                    font-size: 14px;
                    margin-top: 4px;
                  }
                  .text_51 {
                    margin: 2px 0px 0px 0px;
                    color: #68eaff;
                    display: flex;
                    width: 100%;
                    box-sizing: border-box;
                    font-size: 16px;
                    margin-top: 2px;
                  }
                }
              }
            }
          }
          .normal_19 {
            width: 100%;
            margin: 15px 0;
            box-sizing: border-box;
            height: calc(33.3333% - 10px);
            .text_52 {
              padding: 0px 0px 0px 10px;
              color: #fff;
              background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319592707391526.png");
              display: flex;
              box-sizing: border-box;
              padding-bottom: 0px;
              width: 100%;
              font-size: 20px;
              background-size: 100% 100%;
              background-position: center;
              background-repeat: no-repeat;
              text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.83);
              padding-left: 10px;
              font-weight: bold;
              height: 51px;
            }
            .custom_4 {
              width: 100%;
              box-sizing: border-box;
              height: calc(100% - 51px);
            }
          }
          .normal_20 {
            width: 100%;
            box-sizing: border-box;
            height: calc(33.3333% - 10px);
            .text_53 {
              padding: 0px 0px 0px 10px;
              color: #fff;
              background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319592707391526.png");
              display: flex;
              box-sizing: border-box;
              padding-bottom: 0px;
              width: 100%;
              font-size: 20px;
              background-size: 100% 100%;
              background-position: center;
              background-repeat: no-repeat;
              text-shadow: 0px 4px 4px rgba(0, 0, 0, 0.83);
              padding-left: 10px;
              font-weight: bold;
              height: 51px;
            }
            .custom_5 {
              width: 100%;
              box-sizing: border-box;
              height: calc(100% - 51px);
            }
          }
        }
      }
      .normal_21 {
        background-image: url("https://fmy-simple-test.oss-cn-wuhan-lr.aliyuncs.com/fmCloud/2025-09-17/8319592097120294.png");
        width: 100%;
        box-sizing: border-box;
        background-size: 100% 100%;
        background-position: center;
        background-repeat: no-repeat;
        height: 45px;
      }
    }
  }
}
</style>
